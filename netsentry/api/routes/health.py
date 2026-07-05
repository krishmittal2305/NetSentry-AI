"""
health.py — Health-check and model-metrics endpoints.

Endpoints:
  GET /health     → API liveness + component status
  GET /metrics    → cached classification metrics from training
"""

from __future__ import annotations

import json
import time
from pathlib import Path

from fastapi import APIRouter

from netsentry.api.schemas import HealthResponse, ModelMetrics
from netsentry.config import MODEL_DIR

router = APIRouter(tags=["Health"])

# Set during app startup
_start_time: float = time.time()
_model_loaded: bool = False
_pipeline_loaded: bool = False
_forecaster_loaded: bool = False


def init_health_state(model_ok: bool, pipeline_ok: bool, forecaster_ok: bool):
    global _model_loaded, _pipeline_loaded, _forecaster_loaded, _start_time
    _model_loaded = model_ok
    _pipeline_loaded = pipeline_ok
    _forecaster_loaded = forecaster_ok
    _start_time = time.time()


@router.get("/health", response_model=HealthResponse)
async def health_check():
    """API liveness check with component status."""
    from netsentry import __version__
    return HealthResponse(
        status="healthy" if _model_loaded else "degraded",
        model_loaded=_model_loaded,
        pipeline_loaded=_pipeline_loaded,
        forecaster_loaded=_forecaster_loaded,
        uptime_seconds=round(time.time() - _start_time, 1),
        version=__version__,
    )


@router.get("/metrics", response_model=ModelMetrics)
async def get_model_metrics():
    """Return cached classification metrics from the last training run."""
    metrics_path = MODEL_DIR / "xgb_classifier_metrics.json"
    if not metrics_path.exists():
        # Return placeholder metrics if no training has been run
        return ModelMetrics(
            accuracy=0.0,
            macro_f1=0.0,
            weighted_f1=0.0,
            class_names=[],
            classification_report=None,
            confusion_matrix=None,
        )

    data = json.loads(metrics_path.read_text())
    return ModelMetrics(
        accuracy=data.get("accuracy", 0.0),
        macro_f1=data.get("macro_f1", 0.0),
        weighted_f1=data.get("weighted_f1", 0.0),
        class_names=list(data.get("classification_report", {}).keys()),
        classification_report=data.get("classification_report"),
        confusion_matrix=data.get("confusion_matrix"),
    )
