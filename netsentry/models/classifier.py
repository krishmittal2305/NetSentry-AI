"""
classifier.py — XGBoost & LightGBM training, evaluation, and serialization.

Provides:
  - train_xgb()    → train an XGBClassifier with class-weight balancing
  - train_lgbm()   → train a LGBMClassifier (benchmark)
  - evaluate()     → compute classification report, confusion matrix, macro-F1
  - save_model() / load_model() → joblib-based persistence
"""

from __future__ import annotations

import json
import logging
from pathlib import Path
from typing import Any, Optional

import joblib
import numpy as np
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix,
    f1_score,
)
from sklearn.model_selection import StratifiedKFold, cross_val_score
from xgboost import XGBClassifier

try:
    from lightgbm import LGBMClassifier
    _HAS_LGBM = True
except ImportError:
    _HAS_LGBM = False

from netsentry.config import LGBM_PARAMS, MODEL_DIR, XGB_PARAMS

logger = logging.getLogger(__name__)


# ──────────────────────────────────────────────
# Class-weight helper
# ──────────────────────────────────────────────

def _compute_sample_weights(y: np.ndarray) -> np.ndarray:
    """Compute inverse-frequency sample weights for class imbalance."""
    classes, counts = np.unique(y, return_counts=True)
    total = len(y)
    weight_map = {cls: total / (len(classes) * cnt) for cls, cnt in zip(classes, counts)}
    return np.array([weight_map[c] for c in y], dtype=np.float32)


# ──────────────────────────────────────────────
# Training
# ──────────────────────────────────────────────

def train_xgb(
    X_train: np.ndarray,
    y_train: np.ndarray,
    num_classes: int,
    *,
    params: Optional[dict] = None,
    use_sample_weights: bool = True,
) -> XGBClassifier:
    """
    Train an XGBoost classifier with optional sample-weight balancing.
    """
    p = {**XGB_PARAMS, **(params or {})}
    p["num_class"] = num_classes
    p["objective"] = "multi:softprob"

    model = XGBClassifier(**p)

    fit_kwargs: dict[str, Any] = {}
    if use_sample_weights:
        fit_kwargs["sample_weight"] = _compute_sample_weights(y_train)
        logger.info("Using inverse-frequency sample weights for class balancing")

    logger.info("Training XGBClassifier (%d classes, %d samples, %d features) …",
                num_classes, X_train.shape[0], X_train.shape[1])
    model.fit(X_train, y_train, **fit_kwargs)
    logger.info("Training complete.")
    return model


def train_lgbm(
    X_train: np.ndarray,
    y_train: np.ndarray,
    num_classes: int,
    *,
    params: Optional[dict] = None,
    use_sample_weights: bool = True,
) -> "LGBMClassifier":
    """Train a LightGBM classifier (benchmark comparison)."""
    if not _HAS_LGBM:
        raise ImportError("LightGBM is not installed.  pip install lightgbm")

    p = {**LGBM_PARAMS, **(params or {})}
    p["num_class"] = num_classes
    p["objective"] = "multiclass"

    model = LGBMClassifier(**p)

    fit_kwargs: dict[str, Any] = {}
    if use_sample_weights:
        fit_kwargs["sample_weight"] = _compute_sample_weights(y_train)

    logger.info("Training LGBMClassifier (%d classes, %d samples) …",
                num_classes, X_train.shape[0])
    model.fit(X_train, y_train, **fit_kwargs)
    logger.info("Training complete.")
    return model


# ──────────────────────────────────────────────
# Evaluation
# ──────────────────────────────────────────────

def evaluate(
    model,
    X_test: np.ndarray,
    y_test: np.ndarray,
    *,
    class_names: Optional[list[str]] = None,
) -> dict[str, Any]:
    """
    Evaluate a classifier and return a results dictionary.

    Returns
    -------
    dict with keys: accuracy, macro_f1, weighted_f1, classification_report,
                    confusion_matrix, per_class
    """
    y_pred = model.predict(X_test)

    acc = accuracy_score(y_test, y_pred)
    macro_f1 = f1_score(y_test, y_pred, average="macro")
    weighted_f1 = f1_score(y_test, y_pred, average="weighted")

    report = classification_report(
        y_test, y_pred,
        target_names=class_names,
        output_dict=True,
        zero_division=0,
    )
    cm = confusion_matrix(y_test, y_pred)

    results = {
        "accuracy": round(acc, 4),
        "macro_f1": round(macro_f1, 4),
        "weighted_f1": round(weighted_f1, 4),
        "classification_report": report,
        "confusion_matrix": cm.tolist(),
    }

    logger.info("Accuracy: %.4f  |  Macro-F1: %.4f  |  Weighted-F1: %.4f",
                acc, macro_f1, weighted_f1)

    if class_names:
        print("\n" + classification_report(y_test, y_pred, target_names=class_names, zero_division=0))

    return results


def cross_validate(
    model,
    X: np.ndarray,
    y: np.ndarray,
    *,
    n_splits: int = 5,
) -> dict[str, float]:
    """Run stratified K-fold cross-validation and return mean/std F1."""
    skf = StratifiedKFold(n_splits=n_splits, shuffle=True, random_state=42)
    scores = cross_val_score(model, X, y, cv=skf, scoring="f1_macro", n_jobs=-1)
    result = {
        "mean_f1": round(scores.mean(), 4),
        "std_f1": round(scores.std(), 4),
        "fold_scores": [round(s, 4) for s in scores],
    }
    logger.info("CV Macro-F1: %.4f ± %.4f", result["mean_f1"], result["std_f1"])
    return result


# ──────────────────────────────────────────────
# Persistence
# ──────────────────────────────────────────────

def save_model(
    model,
    name: str = "xgb_classifier",
    out_dir: Optional[Path] = None,
    metrics: Optional[dict] = None,
) -> Path:
    """Save a trained model and (optionally) its evaluation metrics."""
    out_dir = out_dir or MODEL_DIR
    out_dir.mkdir(parents=True, exist_ok=True)

    model_path = out_dir / f"{name}.pkl"
    joblib.dump(model, model_path)
    logger.info("Model saved → %s", model_path)

    if metrics:
        metrics_path = out_dir / f"{name}_metrics.json"
        metrics_path.write_text(json.dumps(metrics, indent=2, default=str))
        logger.info("Metrics saved → %s", metrics_path)

    return model_path


def load_model(name: str = "xgb_classifier", model_dir: Optional[Path] = None):
    """Load a trained model from disk."""
    model_dir = model_dir or MODEL_DIR
    model_path = model_dir / f"{name}.pkl"
    if not model_path.exists():
        raise FileNotFoundError(f"Model not found: {model_path}")
    return joblib.load(model_path)
