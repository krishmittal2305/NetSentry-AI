"""
schemas.py — Pydantic v2 request/response models for the NetSentry AI API.
"""

from __future__ import annotations

from datetime import datetime
from typing import Any, Optional

from pydantic import BaseModel, Field


# ──────────────────────────────────────────────
# Prediction schemas
# ──────────────────────────────────────────────

class FlowFeatures(BaseModel):
    """A single network flow represented as a feature vector."""
    features: dict[str, float] = Field(
        ...,
        description="Mapping of feature names to values (must match the trained feature set)"
    )
    timestamp: Optional[datetime] = Field(
        default=None,
        description="When this flow was observed (for time-series tracking)"
    )


class PredictionResult(BaseModel):
    """Prediction result for a single flow."""
    predicted_class: str
    confidence: float = Field(..., ge=0, le=1)
    probabilities: dict[str, float]
    timestamp: Optional[datetime] = None
    explanation: Optional[dict[str, Any]] = Field(
        default=None,
        description="SHAP-based explanation (top features, natural language)"
    )


class BatchPredictionRequest(BaseModel):
    """Request body for batch prediction."""
    flows: list[FlowFeatures]
    include_explanation: bool = Field(
        default=False,
        description="Whether to include SHAP explanations (slower)"
    )


class BatchPredictionResponse(BaseModel):
    """Response for batch prediction."""
    predictions: list[PredictionResult]
    total: int
    processing_time_ms: float


# ──────────────────────────────────────────────
# Health / Metrics schemas
# ──────────────────────────────────────────────

class HealthResponse(BaseModel):
    """API health check response."""
    status: str = "healthy"
    model_loaded: bool
    pipeline_loaded: bool
    forecaster_loaded: bool
    uptime_seconds: float
    version: str


class ModelMetrics(BaseModel):
    """Cached model evaluation metrics."""
    accuracy: float
    macro_f1: float
    weighted_f1: float
    class_names: list[str]
    classification_report: Optional[dict[str, Any]] = None
    confusion_matrix: Optional[list[list[int]]] = None


# ──────────────────────────────────────────────
# Forecast schemas
# ──────────────────────────────────────────────

class ForecastRequest(BaseModel):
    """Request body for traffic forecast."""
    periods: int = Field(default=60, ge=1, le=500, description="Number of future periods")
    granularity: str = Field(default="5min", description="Time bin width")


class ForecastPoint(BaseModel):
    """A single forecast data point."""
    ds: str
    yhat: float
    yhat_lower: float
    yhat_upper: float


class ForecastResponse(BaseModel):
    """Response for traffic forecast."""
    forecast: list[ForecastPoint]
    total_points: int
    granularity: str


# ──────────────────────────────────────────────
# Threat feed schemas
# ──────────────────────────────────────────────

class ThreatEvent(BaseModel):
    """A detected threat for the live feed."""
    id: str
    timestamp: datetime
    predicted_class: str
    confidence: float
    source_summary: Optional[str] = None
    top_features: Optional[list[dict[str, Any]]] = None
    severity: str = Field(default="medium", description="low / medium / high / critical")


class ThreatFeedResponse(BaseModel):
    """Recent threat events."""
    threats: list[ThreatEvent]
    total: int
    since: Optional[datetime] = None
