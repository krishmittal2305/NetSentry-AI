"""
pipeline.py — End-to-end sklearn-compatible preprocessing pipeline.

Wraps cleaning + feature selection + scaling into a single Pipeline object
that can be fitted once and serialised with joblib for use at inference time.
"""

from __future__ import annotations

import logging
from pathlib import Path
from typing import Optional

import joblib
import numpy as np
import pandas as pd
from sklearn.base import BaseEstimator, TransformerMixin
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import LabelEncoder, StandardScaler

from netsentry.config import LABEL_COLUMN, MODEL_DIR

logger = logging.getLogger(__name__)


# ──────────────────────────────────────────────
# Custom Transformers
# ──────────────────────────────────────────────

class InfReplacer(BaseEstimator, TransformerMixin):
    """Replace ±inf with NaN, then fill NaNs with column median."""

    def fit(self, X, y=None):
        X_clean = pd.DataFrame(X).replace([np.inf, -np.inf], np.nan)
        self.medians_ = X_clean.median()
        return self

    def transform(self, X):
        X_clean = pd.DataFrame(X).replace([np.inf, -np.inf], np.nan)
        return X_clean.fillna(self.medians_).values


class FeatureClipper(BaseEstimator, TransformerMixin):
    """Clip extreme values at the 1st and 99th percentiles."""

    def __init__(self, lower_q: float = 0.01, upper_q: float = 0.99):
        self.lower_q = lower_q
        self.upper_q = upper_q

    def fit(self, X, y=None):
        arr = np.array(X, dtype=np.float32)
        self.lower_ = np.nanpercentile(arr, self.lower_q * 100, axis=0)
        self.upper_ = np.nanpercentile(arr, self.upper_q * 100, axis=0)
        return self

    def transform(self, X):
        arr = np.array(X, dtype=np.float32)
        return np.clip(arr, self.lower_, self.upper_)


# ──────────────────────────────────────────────
# Pipeline Builder
# ──────────────────────────────────────────────

def build_preprocessing_pipeline() -> Pipeline:
    """
    Construct the preprocessing pipeline:
      1. InfReplacer   — handle inf / NaN
      2. FeatureClipper — clip outliers
      3. StandardScaler — zero-mean, unit-variance
    """
    return Pipeline([
        ("inf_replacer", InfReplacer()),
        ("clipper", FeatureClipper()),
        ("scaler", StandardScaler()),
    ])


# ──────────────────────────────────────────────
# Label Encoding helpers
# ──────────────────────────────────────────────

def fit_label_encoder(y: pd.Series) -> LabelEncoder:
    """Fit a LabelEncoder and return it."""
    le = LabelEncoder()
    le.fit(y)
    logger.info("Classes: %s", list(le.classes_))
    return le


# ──────────────────────────────────────────────
# Persistence
# ──────────────────────────────────────────────

def save_pipeline(pipeline: Pipeline, label_encoder: LabelEncoder,
                  out_dir: Optional[Path] = None) -> None:
    """Save the fitted pipeline and label encoder to disk."""
    out_dir = out_dir or MODEL_DIR
    out_dir.mkdir(parents=True, exist_ok=True)

    joblib.dump(pipeline, out_dir / "feature_pipeline.pkl")
    joblib.dump(label_encoder, out_dir / "label_encoder.pkl")
    logger.info("Saved pipeline + label encoder → %s", out_dir)


def load_pipeline(model_dir: Optional[Path] = None) -> tuple[Pipeline, LabelEncoder]:
    """Load the fitted pipeline and label encoder from disk."""
    model_dir = model_dir or MODEL_DIR
    pipeline = joblib.load(model_dir / "feature_pipeline.pkl")
    le = joblib.load(model_dir / "label_encoder.pkl")
    return pipeline, le


# ──────────────────────────────────────────────
# Convenience: prepare_dataset
# ──────────────────────────────────────────────

def prepare_dataset(
    df: pd.DataFrame,
    feature_cols: list[str],
    label_col: str = "attack_family",
    *,
    fit: bool = True,
    pipeline: Optional[Pipeline] = None,
    label_encoder: Optional[LabelEncoder] = None,
) -> tuple[np.ndarray, np.ndarray, Pipeline, LabelEncoder]:
    """
    One-call dataset preparation:
      - Select feature columns
      - Fit or transform with the preprocessing pipeline
      - Encode labels

    Parameters
    ----------
    df : DataFrame
    feature_cols : list of feature column names
    label_col : str
    fit : bool
        If True, fit a new pipeline + encoder.  If False, use provided ones.
    pipeline, label_encoder : optional pre-fitted objects (required when fit=False)

    Returns
    -------
    (X, y_encoded, pipeline, label_encoder)
    """
    X_raw = df[feature_cols].values.astype(np.float32)
    y_raw = df[label_col]

    if fit:
        pipeline = build_preprocessing_pipeline()
        X = pipeline.fit_transform(X_raw)
        label_encoder = fit_label_encoder(y_raw)
    else:
        if pipeline is None or label_encoder is None:
            raise ValueError("Must provide pipeline and label_encoder when fit=False")
        X = pipeline.transform(X_raw)

    y = label_encoder.transform(y_raw)
    return X, y, pipeline, label_encoder
