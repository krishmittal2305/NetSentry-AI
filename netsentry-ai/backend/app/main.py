from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from .routers import predict, forecast, dashboard
from .services import ml_service

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Load ML models
    ml_service.load_models()
    yield
    # Shutdown: Clean up resources if necessary
    pass

app = FastAPI(
    title="NetSentry AI Backend",
    description="REST API for real-time network threat detection and forecasting.",
    version="1.0.0",
    lifespan=lifespan
)

# Allow Streamlit local access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(predict.router)
app.include_router(forecast.router)
app.include_router(dashboard.router)

@app.get("/")
def read_root():
    return {"message": "NetSentry AI Backend is running"}
