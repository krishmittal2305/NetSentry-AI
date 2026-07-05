#!/usr/bin/env python3
"""
train_classifier_v2.py

Upgrades the baseline classifier to XGBoost with basic hyperparameter tuning.
Uses sample weights to handle class imbalance (since XGBoost doesn't have a 
native class_weight='balanced' for multiclass).
Generates SHAP plots (Global and Local) and saves them to docs/model_explainability/.
Saves the improved model as classifier_v2.pkl.
"""

import logging
from pathlib import Path

import pandas as pd
import numpy as np
import xgboost as xgb
from sklearn.model_selection import RandomizedSearchCV
from sklearn.utils.class_weight import compute_sample_weight
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix
import joblib
import shap
import matplotlib.pyplot as plt

logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(levelname)s - %(message)s")

SCRIPT_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = SCRIPT_DIR.parent.parent
PROCESSED_DATA_DIR = PROJECT_ROOT / "ml" / "data" / "processed" / "nsl-kdd"
MODELS_DIR = PROJECT_ROOT / "ml" / "saved_models"
EXPLAIN_DIR = PROJECT_ROOT / "docs" / "model_explainability"

def main():
    logging.info("Loading train and test datasets...")
    train_df = pd.read_parquet(PROCESSED_DATA_DIR / 'train.parquet')
    test_df = pd.read_parquet(PROCESSED_DATA_DIR / 'test.parquet')
    
    X_train = train_df.drop(columns=['target'])
    y_train = train_df['target']
    
    X_test = test_df.drop(columns=['target'])
    y_test = test_df['target']
    
    logging.info("Computing sample weights for class imbalance...")
    sample_weights = compute_sample_weight(class_weight='balanced', y=y_train)
    
    logging.info("Training XGBoost Classifier (v2) with RandomizedSearchCV...")
    # Base model
    xgb_clf = xgb.XGBClassifier(
        objective='multi:softmax',
        num_class=len(np.unique(y_train)),
        random_state=42,
        n_jobs=-1
    )
    
    # Small, reasonable parameter grid
    param_grid = {
        'max_depth': [5, 7, 9],
        'learning_rate': [0.05, 0.1, 0.2],
        'n_estimators': [50, 100]
    }
    
    # Random search to save time compared to exhaustive grid
    search = RandomizedSearchCV(
        xgb_clf, 
        param_distributions=param_grid, 
        n_iter=5, # limit iterations for speed
        scoring='f1_macro', 
        cv=3, 
        random_state=42, 
        n_jobs=-1
    )
    
    search.fit(X_train, y_train, sample_weight=sample_weights)
    
    best_clf = search.best_estimator_
    logging.info(f"Best parameters found: {search.best_params_}")
    
    logging.info("Evaluating on Test set...")
    y_pred = best_clf.predict(X_test)
    
    acc = accuracy_score(y_test, y_pred)
    prec = precision_score(y_test, y_pred, average='macro', zero_division=0)
    rec = recall_score(y_test, y_pred, average='macro', zero_division=0)
    f1 = f1_score(y_test, y_pred, average='macro', zero_division=0)
    cm = confusion_matrix(y_test, y_pred)
    
    print("\n" + "="*40)
    print("IMPROVED CLASSIFIER RESULTS (v2 - XGBoost)")
    print("="*40)
    print(f"Accuracy:  {acc:.4f}")
    print(f"Precision: {prec:.4f} (Macro)")
    print(f"Recall:    {rec:.4f} (Macro)")
    print(f"F1 Score:  {f1:.4f} (Macro)")
    print("\nConfusion Matrix:")
    print(cm)
    print("="*40 + "\n")
    
    model_path = MODELS_DIR / 'classifier_v2.pkl'
    logging.info(f"Saving improved model to {model_path}")
    joblib.dump(best_clf, model_path)
    
    # --- SHAP EXPLAINABILITY ---
    logging.info("Generating SHAP explanations...")
    
    # Use a small background dataset for the explainer to be fast
    X_background = shap.sample(X_train, 100)
    explainer = shap.TreeExplainer(best_clf)
    
    # Explain a small subset of the test set (100 instances) to keep memory/time low
    X_test_sample = X_test.iloc[:100]
    shap_values = explainer.shap_values(X_test_sample)
    
    # Global Feature Importance Plot (Summary Plot)
    plt.figure()
    # For multi-class, shap_values is a list of arrays. We can plot for a specific class or mean absolute
    shap.summary_plot(shap_values, X_test_sample, plot_type="bar", show=False)
    plt.title("SHAP Global Feature Importance (XGBoost)")
    plt.savefig(EXPLAIN_DIR / 'shap_global_summary.png', bbox_inches='tight')
    plt.close()
    
    # Local Explanation (Waterfall Plot)
    # We use Explainer object for waterfall plots which requires an Explanation object
    explainer_obj = shap.Explainer(best_clf, X_background)
    shap_explanation = explainer_obj(X_test_sample.iloc[[0]])
    
    plt.figure()
    # For multi-class, pick the predicted class of the first instance
    pred_class = int(y_pred[0])
    shap.plots.waterfall(shap_explanation[0, :, pred_class], show=False)
    plt.title(f"SHAP Local Explanation (Instance 0, Predicted Class {pred_class})")
    plt.savefig(EXPLAIN_DIR / 'shap_local_waterfall.png', bbox_inches='tight')
    plt.close()
    
    logging.info(f"SHAP plots saved to {EXPLAIN_DIR}")

if __name__ == "__main__":
    main()
