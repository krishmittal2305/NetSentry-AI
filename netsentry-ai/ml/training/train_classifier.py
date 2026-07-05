#!/usr/bin/env python3
"""
train_classifier.py

Trains a baseline classifier (Shallow Random Forest) on the preprocessed NSL-KDD dataset.
Logs accuracy, precision, recall, F1 (macro-averaged), and confusion matrix.
Saves the model as classifier_baseline_v1.pkl.
"""

import logging
from pathlib import Path

import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix
import joblib

logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(levelname)s - %(message)s")

SCRIPT_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = SCRIPT_DIR.parent.parent
PROCESSED_DATA_DIR = PROJECT_ROOT / "ml" / "data" / "processed" / "nsl-kdd"
MODELS_DIR = PROJECT_ROOT / "ml" / "saved_models"

def main():
    logging.info("Loading train and test datasets...")
    train_df = pd.read_parquet(PROCESSED_DATA_DIR / 'train.parquet')
    test_df = pd.read_parquet(PROCESSED_DATA_DIR / 'test.parquet')
    
    X_train = train_df.drop(columns=['target'])
    y_train = train_df['target']
    
    X_test = test_df.drop(columns=['target'])
    y_test = test_df['target']
    
    logging.info("Training Baseline Shallow Random Forest (max_depth=5, class_weight='balanced')...")
    # We use class_weight='balanced' to handle the massive imbalance of U2R and R2L
    clf = RandomForestClassifier(n_estimators=50, max_depth=5, class_weight='balanced', random_state=42, n_jobs=-1)
    clf.fit(X_train, y_train)
    
    logging.info("Evaluating on Test set...")
    y_pred = clf.predict(X_test)
    
    acc = accuracy_score(y_test, y_pred)
    # Use macro average to see true performance across all classes, equally weighted
    prec = precision_score(y_test, y_pred, average='macro', zero_division=0)
    rec = recall_score(y_test, y_pred, average='macro', zero_division=0)
    f1 = f1_score(y_test, y_pred, average='macro', zero_division=0)
    cm = confusion_matrix(y_test, y_pred)
    
    print("\n" + "="*40)
    print("BASELINE CLASSIFIER RESULTS (v1)")
    print("="*40)
    print(f"Accuracy:  {acc:.4f}")
    print(f"Precision: {prec:.4f} (Macro)")
    print(f"Recall:    {rec:.4f} (Macro)")
    print(f"F1 Score:  {f1:.4f} (Macro)")
    print("\nConfusion Matrix:")
    print(cm)
    print("="*40 + "\n")
    
    model_path = MODELS_DIR / 'classifier_baseline_v1.pkl'
    logging.info(f"Saving baseline model to {model_path}")
    joblib.dump(clf, model_path)

if __name__ == "__main__":
    main()
