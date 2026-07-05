"""
explainer.py — SHAP-based model explainability for NetSentry AI.

Provides:
  - create_explainer()     → build a SHAP TreeExplainer for a tree model
  - explain_single()       → SHAP values + natural-language summary for one sample
  - explain_batch()        → SHAP values for a batch (used by dashboard charts)
  - generate_shap_plots()  → create and save summary / waterfall / force plots
"""

from __future__ import annotations

import logging
from pathlib import Path
from typing import Any, Optional

import numpy as np
import shap

from netsentry.config import MODEL_DIR

logger = logging.getLogger(__name__)


def create_explainer(model, X_background: Optional[np.ndarray] = None) -> shap.TreeExplainer:
    """
    Build a SHAP TreeExplainer.

    For XGBoost / LightGBM, TreeExplainer computes exact Shapley values
    in polynomial time.  A small background dataset (100–500 rows) is
    optional but can improve the baseline reference.
    """
    if X_background is not None:
        logger.info("Creating TreeExplainer with %d background samples", len(X_background))
        return shap.TreeExplainer(model, X_background)
    return shap.TreeExplainer(model)


def explain_single(
    explainer: shap.TreeExplainer,
    x: np.ndarray,
    feature_names: list[str],
    class_names: list[str],
    *,
    predicted_class_idx: Optional[int] = None,
) -> dict[str, Any]:
    """
    Explain a single prediction.

    Returns
    -------
    dict with keys:
      - shap_values       : array of shape (n_classes, n_features)
      - base_value         : array of shape (n_classes,)
      - top_features       : list of (feature_name, shap_value) for the
                             predicted class, sorted by |SHAP| descending
      - natural_language   : human-readable explanation string
    """
    x_2d = x.reshape(1, -1) if x.ndim == 1 else x

    shap_values = explainer.shap_values(x_2d)

    # shap_values can be a list (one array per class) or a 3-D array
    if isinstance(shap_values, list):
        sv_array = np.array(shap_values)  # (n_classes, 1, n_features)
        sv_single = sv_array[:, 0, :]     # (n_classes, n_features)
    else:
        # (1, n_features, n_classes)  → (n_classes, n_features)
        sv_single = shap_values[0].T if shap_values.ndim == 3 else shap_values

    # Base values
    base = explainer.expected_value
    if not isinstance(base, np.ndarray):
        base = np.array(base)

    # Focus on the predicted class
    if predicted_class_idx is None:
        predicted_class_idx = int(np.argmax(sv_single.sum(axis=1) + base))

    sv_class = sv_single[predicted_class_idx]  # (n_features,)

    # Top contributing features (sorted by absolute SHAP value)
    indices = np.argsort(np.abs(sv_class))[::-1]
    top_features = [
        {"feature": feature_names[i], "shap_value": round(float(sv_class[i]), 4)}
        for i in indices[:10]
    ]

    # Natural-language summary
    predicted_label = class_names[predicted_class_idx]
    nl_parts = [f"Prediction: **{predicted_label}**"]
    for tf in top_features[:5]:
        direction = "increases" if tf["shap_value"] > 0 else "decreases"
        nl_parts.append(
            f"  • `{tf['feature']}` {direction} the likelihood "
            f"(SHAP = {tf['shap_value']:+.4f})"
        )
    natural_language = "\n".join(nl_parts)

    return {
        "predicted_class": predicted_label,
        "predicted_class_idx": predicted_class_idx,
        "shap_values": sv_single.tolist(),
        "base_value": base.tolist(),
        "top_features": top_features,
        "natural_language": natural_language,
    }


def explain_batch(
    explainer: shap.TreeExplainer,
    X: np.ndarray,
    feature_names: list[str],
) -> shap.Explanation:
    """
    Compute SHAP values for a batch (used by summary / beeswarm plots).
    """
    shap_values = explainer.shap_values(X)
    # Return as a SHAP Explanation object for easy plotting
    if isinstance(shap_values, list):
        # Multi-class: return values for all classes
        return shap.Explanation(
            values=np.array(shap_values).transpose(1, 2, 0),  # (n_samples, n_features, n_classes)
            base_values=np.array(explainer.expected_value),
            feature_names=feature_names,
            data=X,
        )
    return shap.Explanation(
        values=shap_values,
        base_values=explainer.expected_value,
        feature_names=feature_names,
        data=X,
    )


def generate_shap_summary_data(
    explainer: shap.TreeExplainer,
    X: np.ndarray,
    feature_names: list[str],
    class_names: list[str],
    *,
    max_display: int = 20,
) -> dict[str, Any]:
    """
    Generate data for SHAP summary visualization (used by the dashboard).

    Returns a dict with:
      - global_importance: list of {feature, mean_abs_shap} across all classes
      - per_class_importance: dict class_name → list of {feature, mean_abs_shap}
    """
    shap_values = explainer.shap_values(X)

    if isinstance(shap_values, list):
        sv_array = np.array(shap_values)  # (n_classes, n_samples, n_features)
    else:
        sv_array = shap_values.transpose(2, 0, 1)  # (n_classes, n_samples, n_features)

    # Global importance: mean |SHAP| across all classes and samples
    global_mean = np.mean(np.abs(sv_array), axis=(0, 1))  # (n_features,)
    sorted_idx = np.argsort(global_mean)[::-1][:max_display]
    global_importance = [
        {"feature": feature_names[i], "mean_abs_shap": round(float(global_mean[i]), 4)}
        for i in sorted_idx
    ]

    # Per-class importance
    per_class = {}
    for cls_idx, cls_name in enumerate(class_names):
        cls_mean = np.mean(np.abs(sv_array[cls_idx]), axis=0)
        cls_sorted = np.argsort(cls_mean)[::-1][:max_display]
        per_class[cls_name] = [
            {"feature": feature_names[i], "mean_abs_shap": round(float(cls_mean[i]), 4)}
            for i in cls_sorted
        ]

    return {
        "global_importance": global_importance,
        "per_class_importance": per_class,
    }
