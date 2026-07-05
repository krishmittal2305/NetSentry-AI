#!/usr/bin/env python3
"""
train_forecaster.py

Trains a baseline time-series model (Simple Moving Average) to forecast 
short-term traffic volume from aggregated flow counts.
Because NSL-KDD lacks explicit timestamps, we simulate time windows by aggregating 
every 500 flows into a single "time step".
Saves the baseline model as forecaster_baseline_v1.pkl.
"""

import logging
from pathlib import Path
import numpy as np
import pandas as pd
from sklearn.metrics import mean_absolute_error, mean_squared_error
import joblib

logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(levelname)s - %(message)s")

SCRIPT_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = SCRIPT_DIR.parent.parent
PROCESSED_DATA_DIR = PROJECT_ROOT / "ml" / "data" / "processed" / "nsl-kdd"
MODELS_DIR = PROJECT_ROOT / "ml" / "saved_models"

class SMABaseline:
    """Simple Moving Average Baseline Forecaster"""
    def __init__(self, window_size=3):
        self.window_size = window_size
        self.history = []
        
    def fit(self, series):
        self.history = list(series)
        
    def predict(self, steps=1):
        if len(self.history) < self.window_size:
            return [0] * steps
            
        preds = []
        current_hist = list(self.history)
        for _ in range(steps):
            pred = np.mean(current_hist[-self.window_size:])
            preds.append(pred)
            # Roll forward for multi-step forecast
            current_hist.append(pred)
        return np.array(preds)

def main():
    logging.info("Loading training data to simulate time-series...")
    train_df = pd.read_parquet(PROCESSED_DATA_DIR / 'train.parquet')
    test_df = pd.read_parquet(PROCESSED_DATA_DIR / 'test.parquet')
    
    # Simulate time windows: aggregate every 500 rows into 1 time step (count of flows)
    # Since we are just counting rows, the count is always 500 except the last window.
    # To make it realistic (varying volume), let's simulate volume using 'src_bytes' sum per window
    window_size = 500
    train_vol = [train_df['src_bytes'].iloc[i:i+window_size].sum() for i in range(0, len(train_df), window_size)]
    test_vol = [test_df['src_bytes'].iloc[i:i+window_size].sum() for i in range(0, len(test_df), window_size)]
    
    logging.info(f"Simulated {len(train_vol)} training time-steps and {len(test_vol)} testing time-steps.")
    
    # We will evaluate 1-step ahead forecasting over the test set
    sma = SMABaseline(window_size=5)
    
    # Walk-forward validation over test set
    logging.info("Evaluating Simple Moving Average (window=5) baseline...")
    history = train_vol.copy()
    predictions = []
    actuals = []
    
    for act in test_vol:
        sma.fit(history)
        pred = sma.predict(steps=1)[0]
        predictions.append(pred)
        actuals.append(act)
        history.append(act) # actual is observed
        
    mae = mean_absolute_error(actuals, predictions)
    rmse = np.sqrt(mean_squared_error(actuals, predictions))
    mean_val = np.mean(actuals)
    
    print("\n" + "="*40)
    print("BASELINE FORECASTER RESULTS (v1)")
    print("="*40)
    print(f"Model: Simple Moving Average (window=5)")
    print(f"Target: Sum of src_bytes per 500 flows")
    print(f"Mean Actual Value: {mean_val:,.2f}")
    print(f"MAE:  {mae:,.2f}")
    print(f"RMSE: {rmse:,.2f}")
    print(f"Error % (MAE/Mean): {(mae/mean_val)*100:.2f}%")
    print("="*40 + "\n")
    
    model_path = MODELS_DIR / 'forecaster_baseline_v1.pkl'
    logging.info(f"Saving baseline model to {model_path}")
    
    # Fit on all data before saving
    sma.fit(train_vol + test_vol)
    joblib.dump(sma, model_path)

if __name__ == "__main__":
    main()
