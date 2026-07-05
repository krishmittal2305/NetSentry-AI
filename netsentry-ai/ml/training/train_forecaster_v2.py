#!/usr/bin/env python3
"""
train_forecaster_v2.py

Upgrades the baseline forecaster to Prophet.
Prophet is chosen over LSTM because:
1. Data Scale: We only have a few hundred time-steps (aggregated from 500 flows each). 
   Deep learning models like LSTM require thousands of steps to learn sequence representations without severe overfitting.
2. Robustness: Prophet inherently models trends, outliers, and seasonality better on small tabular time-series out-of-the-box.
"""

import logging
from pathlib import Path
import numpy as np
import pandas as pd
from sklearn.metrics import mean_absolute_error, mean_squared_error
from prophet import Prophet
import joblib

logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(levelname)s - %(message)s")

SCRIPT_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = SCRIPT_DIR.parent.parent
PROCESSED_DATA_DIR = PROJECT_ROOT / "ml" / "data" / "processed" / "nsl-kdd"
MODELS_DIR = PROJECT_ROOT / "ml" / "saved_models"

def main():
    logging.info("Loading training data to simulate time-series...")
    train_df = pd.read_parquet(PROCESSED_DATA_DIR / 'train.parquet')
    test_df = pd.read_parquet(PROCESSED_DATA_DIR / 'test.parquet')
    
    # Simulate time windows: aggregate every 500 rows into 1 time step
    window_size = 500
    train_vol = [train_df['src_bytes'].iloc[i:i+window_size].sum() for i in range(0, len(train_df), window_size)]
    test_vol = [test_df['src_bytes'].iloc[i:i+window_size].sum() for i in range(0, len(test_df), window_size)]
    
    # Prophet requires 'ds' (datetime) and 'y' (target) columns
    # We will generate dummy hourly timestamps starting from 2026-01-01
    start_date = pd.Timestamp("2026-01-01 00:00:00")
    
    df_train_prophet = pd.DataFrame({
        'ds': [start_date + pd.Timedelta(hours=i) for i in range(len(train_vol))],
        'y': train_vol
    })
    
    start_test_date = start_date + pd.Timedelta(hours=len(train_vol))
    df_test_prophet = pd.DataFrame({
        'ds': [start_test_date + pd.Timedelta(hours=i) for i in range(len(test_vol))],
        'y': test_vol
    })
    
    logging.info(f"Simulated {len(train_vol)} training time-steps and {len(test_vol)} testing time-steps.")
    
    logging.info("Training Prophet Forecaster (v2)...")
    # Using default hyperparameters which are usually very robust
    model = Prophet(yearly_seasonality=False, weekly_seasonality=False, daily_seasonality=True)
    model.fit(df_train_prophet)
    
    logging.info("Evaluating on Test set...")
    # Predict exactly the test timestamps
    forecast = model.predict(df_test_prophet[['ds']])
    predictions = forecast['yhat'].values
    actuals = df_test_prophet['y'].values
    
    # Floor negative predictions to 0 (can't have negative volume)
    predictions = np.maximum(predictions, 0)
    
    mae = mean_absolute_error(actuals, predictions)
    rmse = np.sqrt(mean_squared_error(actuals, predictions))
    mean_val = np.mean(actuals)
    
    print("\n" + "="*40)
    print("IMPROVED FORECASTER RESULTS (v2 - Prophet)")
    print("="*40)
    print(f"Model: Meta Prophet")
    print(f"Target: Sum of src_bytes per 500 flows")
    print(f"Mean Actual Value: {mean_val:,.2f}")
    print(f"MAE:  {mae:,.2f}")
    print(f"RMSE: {rmse:,.2f}")
    print(f"Error % (MAE/Mean): {(mae/mean_val)*100:.2f}%")
    print("="*40 + "\n")
    
    model_path = MODELS_DIR / 'forecaster_v2.pkl'
    logging.info(f"Saving improved model to {model_path}")
    
    # Retrain on full data (train + test) before saving for production use
    df_full = pd.concat([df_train_prophet, df_test_prophet], ignore_index=True)
    final_model = Prophet(yearly_seasonality=False, weekly_seasonality=False, daily_seasonality=True)
    final_model.fit(df_full)
    
    joblib.dump(final_model, model_path)

if __name__ == "__main__":
    main()
