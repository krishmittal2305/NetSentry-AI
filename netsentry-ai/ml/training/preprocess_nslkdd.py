#!/usr/bin/env python3
"""
preprocess_nslkdd.py

Data Preprocessing & Feature Engineering for the NSL-KDD dataset.
This script:
  1. Loads raw NSL-KDD CSV files.
  2. Drops irrelevant columns (difficulty_level).
  3. Maps 39 detailed attack classes to 5 broad families.
  4. Encodes categorical variables (One-Hot Encoding).
  5. Scales numerical features (StandardScaler).
  6. Encodes target labels (LabelEncoder).
  7. Saves the preprocessed datasets and the preprocessor artifacts.
"""

import os
import logging
from pathlib import Path

import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, OneHotEncoder, LabelEncoder
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
import joblib

logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(levelname)s - %(message)s")

# Setup Paths
SCRIPT_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = SCRIPT_DIR.parent.parent
RAW_DATA_DIR = PROJECT_ROOT / "ml" / "data" / "raw" / "nsl-kdd"
PROCESSED_DATA_DIR = PROJECT_ROOT / "ml" / "data" / "processed" / "nsl-kdd"
MODELS_DIR = PROJECT_ROOT / "ml" / "saved_models"

# NSL-KDD Columns (as defined in previous analysis)
COLUMNS = [
    'duration', 'protocol_type', 'service', 'flag', 'src_bytes', 'dst_bytes',
    'land', 'wrong_fragment', 'urgent', 'hot', 'num_failed_logins', 'logged_in',
    'num_compromised', 'root_shell', 'su_attempted', 'num_root', 'num_file_creations',
    'num_shells', 'num_access_files', 'num_outbound_cmds', 'is_host_login',
    'is_guest_login', 'count', 'srv_count', 'serror_rate', 'srv_serror_rate',
    'rerror_rate', 'srv_rerror_rate', 'same_srv_rate', 'diff_srv_rate',
    'srv_diff_host_rate', 'dst_host_count', 'dst_host_srv_count',
    'dst_host_same_srv_rate', 'dst_host_diff_srv_rate', 'dst_host_same_src_port_rate',
    'dst_host_srv_diff_host_rate', 'dst_host_serror_rate', 'dst_host_srv_serror_rate',
    'dst_host_rerror_rate', 'dst_host_srv_rerror_rate', 'label', 'difficulty_level'
]

# Attack Family Mappings
DOS_ATTACKS = ['apache2', 'back', 'land', 'neptune', 'mailbomb', 'pod', 'processtable', 'smurf', 'teardrop', 'udpstorm', 'worm']
PROBE_ATTACKS = ['ipsweep', 'mscan', 'nmap', 'portsweep', 'saint', 'satan']
R2L_ATTACKS = ['dictionary', 'ftp_write', 'guess_passwd', 'httptunnel', 'imap', 'multihop', 'named', 'phf', 'sendmail', 'snmpgetattack', 'snmpguess', 'spy', 'warezclient', 'warezmaster', 'xlock', 'xsnoop']
U2R_ATTACKS = ['buffer_overflow', 'loadmodule', 'perl', 'ps', 'rootkit', 'sqlattack', 'xterm']

def map_attack_class(attack):
    attack = attack.strip()
    if attack == 'normal': return 'Normal'
    elif attack in DOS_ATTACKS: return 'DoS'
    elif attack in PROBE_ATTACKS: return 'Probe'
    elif attack in R2L_ATTACKS: return 'R2L'
    elif attack in U2R_ATTACKS: return 'U2R'
    return 'Unknown'

def load_data():
    train_path = RAW_DATA_DIR / 'KDDTrain+.txt'
    test_path = RAW_DATA_DIR / 'KDDTest+.txt'
    
    if not train_path.exists() or not test_path.exists():
        raise FileNotFoundError(f"Raw data not found in {RAW_DATA_DIR}. Please run the download script first.")
    
    logging.info("Loading raw datasets...")
    df_train = pd.read_csv(train_path, names=COLUMNS, index_col=False)
    df_test = pd.read_csv(test_path, names=COLUMNS, index_col=False)
    
    return df_train, df_test

def main():
    PROCESSED_DATA_DIR.mkdir(parents=True, exist_ok=True)
    MODELS_DIR.mkdir(parents=True, exist_ok=True)
    
    df_train, df_test = load_data()
    
    # 1. Map labels and drop irrelevant columns
    logging.info("Mapping attack labels...")
    df_train['attack_class'] = df_train['label'].apply(map_attack_class)
    df_test['attack_class'] = df_test['label'].apply(map_attack_class)
    
    # Drop original label and difficulty_level
    df_train.drop(columns=['label', 'difficulty_level'], inplace=True, errors='ignore')
    df_test.drop(columns=['label', 'difficulty_level'], inplace=True, errors='ignore')
    
    # Separate features and target
    X_train_raw = df_train.drop(columns=['attack_class'])
    y_train_raw = df_train['attack_class']
    
    X_test_raw = df_test.drop(columns=['attack_class'])
    y_test_raw = df_test['attack_class']
    
    # 2. Define Feature Engineering / Preprocessing Pipelines
    # NSL-KDD categorical columns
    categorical_features = ['protocol_type', 'service', 'flag']
    numeric_features = [col for col in X_train_raw.columns if col not in categorical_features]
    
    logging.info("Building preprocessing pipelines...")
    numeric_transformer = Pipeline(steps=[
        ('scaler', StandardScaler())
    ])
    
    categorical_transformer = Pipeline(steps=[
        # handle_unknown='ignore' prevents errors if test set has new categories
        ('onehot', OneHotEncoder(handle_unknown='ignore', sparse_output=False))
    ])
    
    preprocessor = ColumnTransformer(
        transformers=[
            ('num', numeric_transformer, numeric_features),
            ('cat', categorical_transformer, categorical_features)
        ])
    
    # Fit and transform
    logging.info("Fitting preprocessor and transforming data...")
    X_train_processed = preprocessor.fit_transform(X_train_raw)
    X_test_processed = preprocessor.transform(X_test_raw)
    
    # Get feature names after one-hot encoding
    num_cols = numeric_features
    cat_cols = preprocessor.named_transformers_['cat']['onehot'].get_feature_names_out(categorical_features).tolist()
    all_feature_names = num_cols + cat_cols
    
    # Create DataFrames with correct column names
    X_train_df = pd.DataFrame(X_train_processed, columns=all_feature_names)
    X_test_df = pd.DataFrame(X_test_processed, columns=all_feature_names)
    
    # Target Encoding
    logging.info("Encoding target labels...")
    label_encoder = LabelEncoder()
    y_train_encoded = label_encoder.fit_transform(y_train_raw)
    y_test_encoded = label_encoder.transform(y_test_raw)
    
    X_train_df['target'] = y_train_encoded
    X_test_df['target'] = y_test_encoded
    
    # 3. Serialization
    logging.info(f"Saving processed data to {PROCESSED_DATA_DIR}...")
    X_train_df.to_parquet(PROCESSED_DATA_DIR / 'train_processed.parquet', index=False)
    X_test_df.to_parquet(PROCESSED_DATA_DIR / 'test_processed.parquet', index=False)
    
    logging.info(f"Saving preprocessor artifacts to {MODELS_DIR}...")
    joblib.dump(preprocessor, MODELS_DIR / 'nslkdd_preprocessor.joblib')
    joblib.dump(label_encoder, MODELS_DIR / 'nslkdd_label_encoder.joblib')
    
    # Save a reference to feature names for the API later
    import json
    with open(MODELS_DIR / 'nslkdd_feature_names.json', 'w') as f:
        json.dump(all_feature_names, f)
        
    logging.info(f"Preprocessing complete! Final training shape: {X_train_df.shape} (including target)")
    logging.info(f"Classes found: {list(label_encoder.classes_)}")

if __name__ == "__main__":
    main()
