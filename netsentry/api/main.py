"""
main.py — FastAPI application entry point for NetSentry AI.

Run with:
    uvicorn netsentry.api.main:app --reload --host 127.0.0.1 --port 8000

The app uses a lifespan context manager to load ML models and pipelines
at startup, making them available to all route handlers.
"""

from __future__ import annotations

import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from netsentry.config import MODEL_DIR

logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Load models and pipelines at startup; clean up on shutdown."""
    model_ok = pipeline_ok = forecaster_ok = False

    # ── Load classifier ──
    try:
        from netsentry.models.classifier import load_model
        model = load_model("xgb_classifier")
        model_ok = True
        logger.info("✓ Classifier loaded")
    except FileNotFoundError:
        model = None
        logger.warning("✗ Classifier not found — prediction endpoints will return 503")

    # ── Load preprocessing pipeline + label encoder ──
    try:
        from netsentry.preprocessing.pipeline import load_pipeline
        pipeline, label_encoder = load_pipeline()
        pipeline_ok = True
        logger.info("✓ Pipeline + label encoder loaded")
    except FileNotFoundError:
        pipeline = label_encoder = None
        logger.warning("✗ Pipeline not found")

    # ── Load feature list ──
    try:
        from netsentry.preprocessing.feature_selector import load_selected_features
        feature_names = load_selected_features()
        logger.info("✓ Feature list loaded (%d features)", len(feature_names))
    except FileNotFoundError:
        feature_names = []
        logger.warning("✗ Feature list not found")

    # ── Create SHAP explainer ──
    explainer = None
    if model is not None:
        try:
            from netsentry.models.explainer import create_explainer
            explainer = create_explainer(model)
            logger.info("✓ SHAP explainer created")
        except Exception as e:
            logger.warning("✗ Could not create SHAP explainer: %s", e)

    # ── Load Prophet forecaster ──
    prophet_model = None
    try:
        from netsentry.models.forecaster import load_prophet_model
        prophet_model = load_prophet_model()
        forecaster_ok = True
        logger.info("✓ Prophet forecaster loaded")
    except FileNotFoundError:
        logger.warning("✗ Prophet model not found — forecast endpoints will return 503")

    # ── Inject dependencies into route modules ──
    from netsentry.api.routes.predict import init_prediction_deps
    from netsentry.api.routes.health import init_health_state
    from netsentry.api.routes.forecast import init_forecast_deps

    init_prediction_deps(model, pipeline, label_encoder, explainer, feature_names)
    init_health_state(model_ok, pipeline_ok, forecaster_ok)
    init_forecast_deps(prophet_model)

    logger.info("NetSentry AI API ready.")
    yield
    logger.info("NetSentry AI API shutting down.")


# ──────────────────────────────────────────────
# App creation
# ──────────────────────────────────────────────

app = FastAPI(
    title="NetSentry AI",
    description=(
        "Real-Time Network Threat & Performance Intelligence Platform — "
        "REST API for flow classification, SHAP explainability, and traffic forecasting."
    ),
    version="0.1.0",
    lifespan=lifespan,
)

# CORS — allow the Streamlit dashboard to call the API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Register routers ──
from netsentry.api.routes.predict import router as predict_router
from netsentry.api.routes.health import router as health_router
from netsentry.api.routes.forecast import router as forecast_router

app.include_router(predict_router)
app.include_router(health_router)
app.include_router(forecast_router)


@app.get("/", tags=["Root"])
async def root():
    return {
        "name": "NetSentry AI",
        "docs": "/docs",
        "health": "/health",
    }
