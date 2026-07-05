import joblib
import pandas as pd
import numpy as np
from pathlib import Path
import logging

logger = logging.getLogger(__name__)

# Global variables to hold models in memory
preprocessor = None
label_encoder = None
classifier = None
forecaster = None
feature_names = []

MODELS_DIR = Path(__file__).resolve().parent.parent.parent.parent / "ml" / "saved_models"

def load_models():
    global preprocessor, label_encoder, classifier, forecaster, feature_names
    try:
        logger.info("Loading ML models into memory...")
        preprocessor = joblib.load(MODELS_DIR / "preprocessor.joblib")
        label_encoder = joblib.load(MODELS_DIR / "label_encoder.joblib")
        classifier = joblib.load(MODELS_DIR / "classifier_v2.pkl")
        forecaster = joblib.load(MODELS_DIR / "forecaster_v2.pkl")
        
        import json
        with open(MODELS_DIR / "nslkdd_feature_names.json", "r") as f:
            feature_names = json.load(f)
            
        logger.info("Models loaded successfully.")
    except Exception as e:
        logger.error(f"Failed to load models: {e}")
        # We don't raise here, so FastAPI can still start and serve other routes
        # Endpoints needing models will return 503

def predict_flow(features: dict) -> dict:
    if classifier is None:
        raise RuntimeError("Classifier not loaded")
        
    # Create DataFrame with a single row
    # Ensure columns match what the preprocessor expects before transformation
    df_raw = pd.DataFrame([features])
    
    # Fill missing expected features with defaults for robustness
    expected_raw_cols = preprocessor.feature_names_in_ if hasattr(preprocessor, 'feature_names_in_') else []
    categorical_features = ['protocol_type', 'service', 'flag']
    for col in expected_raw_cols:
        if col not in df_raw.columns:
            if col in categorical_features:
                df_raw[col] = "unknown"
            else:
                df_raw[col] = 0.0
            
    # Process
    X_processed = preprocessor.transform(df_raw)
    X_df = pd.DataFrame(X_processed, columns=feature_names)
    
    # Predict
    pred_encoded = classifier.predict(X_df)[0]
    probs = classifier.predict_proba(X_df)[0]
    
    attack_class = label_encoder.inverse_transform([pred_encoded])[0]
    confidence = float(np.max(probs))
    
    return {
        "attack_class": attack_class,
        "confidence": confidence,
        "is_anomaly": attack_class != "Normal",
        "shap_explanation": None # Omitted for speed in live predictions unless requested
    }

def forecast_traffic(steps: int) -> dict:
    if forecaster is None:
        raise RuntimeError("Forecaster not loaded")
        
    # Generate future dates (dummy from current time)
    future_dates = pd.date_range(start=pd.Timestamp.now(), periods=steps, freq='H')
    df_future = pd.DataFrame({'ds': future_dates})
    
    forecast = forecaster.predict(df_future)
    
    return {
        "timestamps": [d.strftime("%Y-%m-%d %H:%M:%S") for d in forecast['ds']],
        "predicted_volume": forecast['yhat'].clip(lower=0).tolist()
    }
