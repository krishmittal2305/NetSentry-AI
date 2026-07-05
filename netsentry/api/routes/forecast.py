"""
forecast.py — Forecast endpoints for the NetSentry AI API.

Endpoints:
  GET  /forecast          → get the latest forecast
  POST /forecast/refresh  → retrain the Prophet model on accumulated data
"""

from __future__ import annotations

from fastapi import APIRouter, HTTPException

from netsentry.api.schemas import ForecastPoint, ForecastRequest, ForecastResponse

router = APIRouter(prefix="/forecast", tags=["Forecast"])

# Set during app startup
_prophet_model = None


def init_forecast_deps(model):
    global _prophet_model
    _prophet_model = model


@router.get("", response_model=ForecastResponse)
async def get_forecast(periods: int = 60, granularity: str = "5min"):
    """Generate a traffic forecast using the trained Prophet model."""
    if _prophet_model is None:
        raise HTTPException(status_code=503, detail="Forecaster not loaded")

    from netsentry.models.forecaster import forecast, forecast_to_json

    fc = forecast(_prophet_model, periods=periods, freq=granularity, include_history=True)
    points = forecast_to_json(fc)

    return ForecastResponse(
        forecast=[ForecastPoint(**p) for p in points],
        total_points=len(points),
        granularity=granularity,
    )


@router.post("/refresh")
async def refresh_forecast():
    """
    Retrain the forecaster on accumulated prediction history.

    This endpoint rebuilds the Prophet model using timestamps from recent
    predictions, allowing the forecast to adapt to live traffic patterns.
    """
    from netsentry.api.routes.predict import _prediction_history
    from netsentry.models.forecaster import (
        build_time_series_from_records,
        train_prophet,
    )

    records = [
        {"timestamp": e.timestamp.isoformat()}
        for e in _prediction_history
        if e.timestamp is not None
    ]

    if len(records) < 10:
        raise HTTPException(
            status_code=400,
            detail=f"Not enough data to train forecaster ({len(records)} records, need ≥ 10)"
        )

    ts = build_time_series_from_records(records)
    global _prophet_model
    _prophet_model = train_prophet(ts)

    return {"status": "ok", "trained_on": len(records), "time_series_points": len(ts)}
