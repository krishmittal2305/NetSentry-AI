"""
feature_selector.py — Automated feature selection for IDS datasets.

Strategies:
  1. Remove zero-variance (constant) columns
  2. Remove one of each pair whose Pearson |r| > threshold (default 0.95)
  3. Rank remaining features by mutual information w.r.t. the target
  4. Optionally keep only top-K features

The selected feature list is persisted so the API and simulator use the
exact same schema at inference time.
"""

from __future__ import annotations

import json
import logging
from pathlib import Path
from typing import Optional

import numpy as np
import pandas as pd
from sklearn.feature_selection import mutual_info_classif

from netsentry.config import CORRELATION_THRESHOLD, LABEL_COLUMN, MODEL_DIR

logger = logging.getLogger(__name__)


def remove_constant_columns(df: pd.DataFrame) -> pd.DataFrame:
    """Drop columns with zero variance."""
    nunique = df.nunique()
    const_cols = nunique[nunique <= 1].index.tolist()
    if const_cols:
        logger.info("Dropping %d constant columns: %s", len(const_cols), const_cols)
        df = df.drop(columns=const_cols)
    return df


def remove_correlated_features(
    df: pd.DataFrame,
    threshold: float = CORRELATION_THRESHOLD,
) -> pd.DataFrame:
    """
    Drop one of each pair of features with |correlation| > threshold.

    Keeps the feature that appears first in column order.
    """
    numeric = df.select_dtypes(include=[np.number])
    corr_matrix = numeric.corr().abs()

    # Upper triangle mask
    upper = corr_matrix.where(
        np.triu(np.ones(corr_matrix.shape, dtype=bool), k=1)
    )

    to_drop = set()
    for col in upper.columns:
        high = upper.index[upper[col] > threshold].tolist()
        to_drop.update(high)

    if to_drop:
        logger.info("Dropping %d highly correlated features (r > %.2f): %s",
                     len(to_drop), threshold, sorted(to_drop)[:10])
        df = df.drop(columns=list(to_drop))
    return df


def rank_by_mutual_information(
    X: pd.DataFrame,
    y: pd.Series,
    *,
    top_k: Optional[int] = None,
    random_state: int = 42,
) -> list[str]:
    """
    Rank numeric features by mutual information with the target.

    Parameters
    ----------
    X : DataFrame
        Numeric feature matrix.
    y : Series
        Target labels (encoded as integers).
    top_k : int, optional
        Return only the top-K features. If None, return all sorted descending.

    Returns
    -------
    list[str]
        Feature names sorted by MI score (highest first).
    """
    numeric_cols = X.select_dtypes(include=[np.number]).columns.tolist()
    mi_scores = mutual_info_classif(
        X[numeric_cols].fillna(0),
        y,
        random_state=random_state,
        n_neighbors=5,
    )
    mi_series = pd.Series(mi_scores, index=numeric_cols).sort_values(ascending=False)

    if top_k:
        mi_series = mi_series.head(top_k)

    logger.info("Top 10 features by MI:\n%s", mi_series.head(10).to_string())
    return mi_series.index.tolist()


def run_feature_selection(
    df: pd.DataFrame,
    label_col: str = "attack_family",
    *,
    corr_threshold: float = CORRELATION_THRESHOLD,
    top_k: Optional[int] = 40,
    save_list: bool = True,
) -> tuple[pd.DataFrame, list[str]]:
    """
    Full feature-selection pipeline.

    1. Remove constant columns
    2. Remove highly correlated features
    3. Rank by MI and keep top-K
    4. Optionally save the feature list for inference

    Returns
    -------
    (selected_df, feature_names)
    """
    # Separate features and target
    y = df[label_col].copy()
    X = df.drop(columns=[label_col, LABEL_COLUMN], errors="ignore")

    # Drop non-numeric for selection purposes
    non_numeric = X.select_dtypes(exclude=[np.number]).columns.tolist()
    if non_numeric:
        logger.info("Excluding non-numeric columns from selection: %s", non_numeric)
        X = X.drop(columns=non_numeric)

    # Step 1 & 2
    X = remove_constant_columns(X)
    X = remove_correlated_features(X, threshold=corr_threshold)

    # Step 3 — MI ranking
    # Encode target as integers for MI computation
    y_encoded = y.astype("category").cat.codes
    selected_features = rank_by_mutual_information(X, y_encoded, top_k=top_k)

    # Build result df
    result = df[selected_features + [label_col]].copy()
    if LABEL_COLUMN in df.columns and LABEL_COLUMN != label_col:
        result[LABEL_COLUMN] = df[LABEL_COLUMN]

    # Step 4 — persist feature list
    if save_list:
        out_path = MODEL_DIR / "selected_features.json"
        out_path.write_text(json.dumps(selected_features, indent=2))
        logger.info("Saved %d selected features → %s", len(selected_features), out_path)

    logger.info("Feature selection complete: %d → %d features", df.shape[1], len(selected_features))
    return result, selected_features


def load_selected_features() -> list[str]:
    """Load the persisted feature list (used at inference time)."""
    path = MODEL_DIR / "selected_features.json"
    if not path.exists():
        raise FileNotFoundError(
            f"Feature list not found at {path}.  Run feature selection first."
        )
    return json.loads(path.read_text())
