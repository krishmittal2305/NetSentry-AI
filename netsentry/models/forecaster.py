"""
forecaster.py — Time-series forecasting for network traffic metrics.

Uses Facebook Prophet for robust, decomposable forecasting of flow counts
or byte volumes aggregated into fixed-width time bins.

Provides:
  - build_time_series()  → aggregate flows into time bins
  - train_prophet()      → fit a Prophet model
  - forecast()           → generate future predictions
  - save / load helpers
"""

from __future__ import annotations

import json
import logging
from pathlib import Path
from typing import Optional

import numpy as np
import pandas as pd

from netsentry.config import (
    FORECAST_GRANULARITY,
    FORECAST_HORIZON,
    FORECAST_TARGET,
    MODEL_DIR,
)

logger = logging.getLogger(__name__)


# ──────────────────────────────────────────────
# Time-series construction
# ──────────────────────────────────────────────

def build_time_series(
    df: pd.DataFrame,
    timestamp_col: str = "Timestamp",
    granularity: str = FORECAST_GRANULARITY,
    target: str = FORECAST_TARGET,
) -> pd.DataFrame:
    """
    Aggregate a flow-level dataframe into a time-series.

    Parameters
    ----------
    df : DataFrame with a timestamp column
    timestamp_col : name of the column containing timestamps
    granularity : pandas resample rule (e.g., '5min', '1h')
    target : what to count — currently 'flow_count'

    Returns
    -------
    DataFrame with columns ['ds', 'y'] as Prophet expects.
    """
    ts = df[[timestamp_col]].copy()
    ts[timestamp_col] = pd.to_datetime(ts[timestamp_col], errors="coerce")
    ts = ts.dropna(subset=[timestamp_col])
    ts = ts.set_index(timestamp_col)

    if target == "flow_count":
        resampled = ts.resample(granularity).size().reset_index(name="y")
    else:
        raise ValueError(f"Unknown target: {target}")

    resampled.columns = ["ds", "y"]
    resampled = resampled.sort_values("ds").reset_index(drop=True)

    logger.info("Built time-series: %d points (granularity=%s)", len(resampled), granularity)
    return resampled


def build_time_series_from_records(
    records: list[dict],
    granularity: str = FORECAST_GRANULARITY,
) -> pd.DataFrame:
    """
    Build a time-series from a list of prediction records (used by live mode).

    Each record should have a 'timestamp' key.
    """
    if not records:
        return pd.DataFrame(columns=["ds", "y"])

    df = pd.DataFrame(records)
    df["timestamp"] = pd.to_datetime(df["timestamp"], errors="coerce")
    df = df.dropna(subset=["timestamp"])
    df = df.set_index("timestamp")
    resampled = df.resample(granularity).size().reset_index(name="y")
    resampled.columns = ["ds", "y"]
    return resampled


# ──────────────────────────────────────────────
# Prophet training
# ──────────────────────────────────────────────

def train_prophet(
    ts: pd.DataFrame,
    *,
    changepoint_prior_scale: float = 0.05,
    seasonality_mode: str = "additive",
) -> "Prophet":
    """
    Fit a Prophet model on the time-series.

    Parameters
    ----------
    ts : DataFrame with columns ['ds', 'y']
    changepoint_prior_scale : flexibility of the trend
    seasonality_mode : 'additive' or 'multiplicative'

    Returns
    -------
    Fitted Prophet model.
    """
    from prophet import Prophet

    model = Prophet(
        changepoint_prior_scale=changepoint_prior_scale,
        seasonality_mode=seasonality_mode,
        daily_seasonality=True,
        weekly_seasonality=True,
        yearly_seasonality=False,  # our datasets span days, not years
    )

    logger.info("Training Prophet on %d data points …", len(ts))
    model.fit(ts)
    logger.info("Prophet training complete.")
    return model


# ──────────────────────────────────────────────
# Forecasting
# ──────────────────────────────────────────────

def forecast(
    model: "Prophet",
    periods: int = FORECAST_HORIZON,
    freq: str = FORECAST_GRANULARITY,
    include_history: bool = True,
) -> pd.DataFrame:
    """
    Generate a forecast DataFrame.

    Returns
    -------
    DataFrame with columns: ds, yhat, yhat_lower, yhat_upper, trend, ...
    """
    future = model.make_future_dataframe(periods=periods, freq=freq, include_history=include_history)
    fc = model.predict(future)
    logger.info("Forecast generated: %d rows (%d future periods)", len(fc), periods)
    return fc


def forecast_to_json(fc: pd.DataFrame) -> list[dict]:
    """Convert a Prophet forecast to a JSON-serialisable list of dicts."""
    cols = ["ds", "yhat", "yhat_lower", "yhat_upper"]
    subset = fc[cols].copy()
    subset["ds"] = subset["ds"].dt.strftime("%Y-%m-%d %H:%M:%S")
    return subset.to_dict(orient="records")


# ──────────────────────────────────────────────
# Persistence
# ──────────────────────────────────────────────

def save_prophet_model(model: "Prophet", out_dir: Optional[Path] = None) -> Path:
    """Save Prophet model as serialized JSON."""
    from prophet.serialize import model_to_json

    out_dir = out_dir or MODEL_DIR
    out_dir.mkdir(parents=True, exist_ok=True)
    path = out_dir / "prophet_model.json"
    path.write_text(model_to_json(model))
    logger.info("Prophet model saved → %s", path)
    return path


def load_prophet_model(model_dir: Optional[Path] = None) -> "Prophet":
    """Load a Prophet model from JSON."""
    from prophet import Prophet
    from prophet.serialize import model_from_json

    model_dir = model_dir or MODEL_DIR
    path = model_dir / "prophet_model.json"
    if not path.exists():
        raise FileNotFoundError(f"Prophet model not found: {path}")
    return model_from_json(path.read_text())
