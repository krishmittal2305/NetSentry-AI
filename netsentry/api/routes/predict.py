"""
predict.py — Prediction endpoints for the NetSentry AI API.

Endpoints:
  POST /predict         → single-flow prediction with optional SHAP explanation
  POST /predict/batch   → batch prediction
  GET  /predict/recent  → recent prediction history (for dashboard)
"""

from __future__ import annotations

import time
import uuid
from collections import deque
from datetime import datetime, timezone
from typing import Any

import numpy as np
from fastapi import APIRouter, HTTPException

from netsentry.api.schemas import (
    BatchPredictionRequest,
    BatchPredictionResponse,
    FlowFeatures,
    PredictionResult,
    ThreatEvent,
    ThreatFeedResponse,
)

router = APIRouter(prefix="/predict", tags=["Prediction"])

# ──────────────────────────────────────────────
# In-memory stores (populated by app startup)
# ──────────────────────────────────────────────
# These are set by main.py during lifespan init
_model = None
_pipeline = None
_label_encoder = None
_explainer = None
_feature_names: list[str] = []

# Rolling buffer of recent predictions for the dashboard feed
MAX_HISTORY = 500
_prediction_history: deque[ThreatEvent] = deque(maxlen=MAX_HISTORY)


def init_prediction_deps(model, pipeline, label_encoder, explainer, feature_names):
    """Called by the app lifespan to inject dependencies."""
    global _model, _pipeline, _label_encoder, _explainer, _feature_names
    _model = model
    _pipeline = pipeline
    _label_encoder = label_encoder
    _explainer = explainer
    _feature_names = feature_names


def _features_to_array(flow: FlowFeatures) -> np.ndarray:
    """Convert a FlowFeatures dict to a numpy array in the correct column order."""
    try:
        return np.array([flow.features.get(f, 0.0) for f in _feature_names], dtype=np.float32)
    except Exception as e:
        raise HTTPException(status_code=422, detail=f"Feature extraction error: {e}")


def _predict_single(x: np.ndarray, include_explanation: bool = True) -> dict[str, Any]:
    """Core prediction logic for a single sample."""
    x_processed = _pipeline.transform(x.reshape(1, -1))
    proba = _model.predict_proba(x_processed)[0]
    pred_idx = int(np.argmax(proba))
    pred_class = _label_encoder.inverse_transform([pred_idx])[0]
    confidence = float(proba[pred_idx])

    prob_dict = {
        _label_encoder.inverse_transform([i])[0]: round(float(p), 4)
        for i, p in enumerate(proba)
    }

    result: dict[str, Any] = {
        "predicted_class": pred_class,
        "confidence": round(confidence, 4),
        "probabilities": prob_dict,
    }

    if include_explanation and _explainer is not None:
        from netsentry.models.explainer import explain_single
        explanation = explain_single(
            _explainer, x, _feature_names,
            list(_label_encoder.classes_),
            predicted_class_idx=pred_idx,
        )
        result["explanation"] = explanation

    return result


def _severity_from_confidence(pred_class: str, confidence: float) -> str:
    """Map prediction + confidence to a severity level."""
    if pred_class == "Benign":
        return "low"
    if confidence >= 0.9:
        return "critical"
    if confidence >= 0.7:
        return "high"
    if confidence >= 0.5:
        return "medium"
    return "low"


# ──────────────────────────────────────────────
# Endpoints
# ──────────────────────────────────────────────

@router.post("", response_model=PredictionResult)
async def predict_single(flow: FlowFeatures):
    """Predict the class of a single network flow."""
    if _model is None:
        raise HTTPException(status_code=503, detail="Model not loaded")

    x = _features_to_array(flow)
    result = _predict_single(x, include_explanation=True)
    result["timestamp"] = flow.timestamp or datetime.now(timezone.utc)

    # Store in threat feed
    severity = _severity_from_confidence(result["predicted_class"], result["confidence"])
    event = ThreatEvent(
        id=str(uuid.uuid4())[:8],
        timestamp=result["timestamp"],
        predicted_class=result["predicted_class"],
        confidence=result["confidence"],
        top_features=result.get("explanation", {}).get("top_features"),
        severity=severity,
    )
    _prediction_history.appendleft(event)

    return PredictionResult(**result)


@router.post("/batch", response_model=BatchPredictionResponse)
async def predict_batch(req: BatchPredictionRequest):
    """Predict classes for a batch of network flows."""
    if _model is None:
        raise HTTPException(status_code=503, detail="Model not loaded")

    start = time.perf_counter()
    predictions = []

    for flow in req.flows:
        x = _features_to_array(flow)
        result = _predict_single(x, include_explanation=req.include_explanation)
        result["timestamp"] = flow.timestamp or datetime.now(timezone.utc)

        severity = _severity_from_confidence(result["predicted_class"], result["confidence"])
        event = ThreatEvent(
            id=str(uuid.uuid4())[:8],
            timestamp=result["timestamp"],
            predicted_class=result["predicted_class"],
            confidence=result["confidence"],
            top_features=result.get("explanation", {}).get("top_features"),
            severity=severity,
        )
        _prediction_history.appendleft(event)
        predictions.append(PredictionResult(**result))

    elapsed_ms = (time.perf_counter() - start) * 1000

    return BatchPredictionResponse(
        predictions=predictions,
        total=len(predictions),
        processing_time_ms=round(elapsed_ms, 2),
    )


@router.get("/recent", response_model=ThreatFeedResponse)
async def get_recent_predictions(limit: int = 50):
    """Return the most recent predictions (threat feed)."""
    threats = list(_prediction_history)[:limit]
    return ThreatFeedResponse(threats=threats, total=len(threats))
