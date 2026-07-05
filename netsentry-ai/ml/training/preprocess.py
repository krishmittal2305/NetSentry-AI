#!/usr/bin/env python3
"""
preprocess.py

Cleans NSL-KDD data, handles class imbalance, splits into train/val/test, 
and saves to ml/data/processed/.

Class Imbalance Strategy: 
Due to severe underrepresentation of U2R (User to Root) and R2L (Root to Local) attacks, 
we will NOT use oversampling (like SMOTE). SMOTE scales poorly and creates synthetic artifacts 
that don't represent real network packets well. 
Instead, we document here that we will use **Algorithm-Level Class Weights** 
(e.g., `scale_pos_weight` in XGBoost, or `class_weight='balanced'` in Scikit-Learn classifiers) 
during the training phase in Phase 5. This forces the algorithm to penalize misclassifications 
of minority classes more heavily.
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

SCRIPT_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = SCRIPT_DIR.parent.parent
RAW_DATA_DIR = PROJECT_ROOT / "ml" / "data" / "raw" / "nsl-kdd"
PROCESSED_DATA_DIR = PROJECT_ROOT / "ml" / "data" / "processed" / "nsl-kdd"
MODELS_DIR = PROJECT_ROOT / "ml" / "saved_models"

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

def main():
    PROCESSED_DATA_DIR.mkdir(parents=True, exist_ok=True)
    MODELS_DIR.mkdir(parents=True, exist_ok=True)
    
    # 1. Load Data
    # For a unified dataset to split into train/val/test, we'll combine Train+ and Test+ 
    # since NSL-KDD Test+ contains novel attacks not in Train+. 
    # Combining and re-splitting ensures stratified distribution across all splits.
    df_train = pd.read_csv(RAW_DATA_DIR / 'KDDTrain+.txt', names=COLUMNS)
    df_test = pd.read_csv(RAW_DATA_DIR / 'KDDTest+.txt', names=COLUMNS)
    df_full = pd.concat([df_train, df_test], axis=0, ignore_index=True)
    
    logging.info(f"Loaded full dataset: {df_full.shape}")
    
    # 2. Handle missing/infinite values (none natively in NSL-KDD, but for robustness)
    df_full.replace([np.inf, -np.inf], np.nan, inplace=True)
    df_full.dropna(inplace=True)
    
    # 3. Map Labels
    df_full['attack_class'] = df_full['label'].apply(map_attack_class)
    df_full.drop(columns=['label', 'difficulty_level'], inplace=True, errors='ignore')
    
    X = df_full.drop(columns=['attack_class'])
    y = df_full['attack_class']
    
    # 4. Train/Val/Test Split (70 / 15 / 15) using stratify
    logging.info("Splitting data into Train (70%), Val (15%), Test (15%)...")
    X_temp, X_test, y_temp, y_test = train_test_split(X, y, test_size=0.15, stratify=y, random_state=42)
    # Remaining 85% gets split to extract 15% overall for validation (15/85 ≈ 0.1764)
    X_train, X_val, y_train, y_val = train_test_split(X_temp, y_temp, test_size=0.17647, stratify=y_temp, random_state=42)
    
    # 5. Preprocessing Pipelines
    categorical_features = ['protocol_type', 'service', 'flag']
    numeric_features = [col for col in X_train.columns if col not in categorical_features]
    
    preprocessor = ColumnTransformer(
        transformers=[
            ('num', StandardScaler(), numeric_features),
            ('cat', OneHotEncoder(handle_unknown='ignore', sparse_output=False), categorical_features)
        ])
    
    logging.info("Fitting standard scaler and one-hot encoders on Training set only...")
    X_train_processed = preprocessor.fit_transform(X_train)
    X_val_processed = preprocessor.transform(X_val)
    X_test_processed = preprocessor.transform(X_test)
    
    # Extract feature names
    cat_cols = preprocessor.named_transformers_['cat'].get_feature_names_out(categorical_features).tolist()
    all_feature_names = numeric_features + cat_cols
    
    X_train_df = pd.DataFrame(X_train_processed, columns=all_feature_names)
    X_val_df = pd.DataFrame(X_val_processed, columns=all_feature_names)
    X_test_df = pd.DataFrame(X_test_processed, columns=all_feature_names)
    
    # Encode target labels
    label_encoder = LabelEncoder()
    X_train_df['target'] = label_encoder.fit_transform(y_train)
    X_val_df['target'] = label_encoder.transform(y_val)
    X_test_df['target'] = label_encoder.transform(y_test)
    
    # 6. Save outputs
    logging.info("Saving datasets to parquet...")
    X_train_df.to_parquet(PROCESSED_DATA_DIR / 'train.parquet', index=False)
    X_val_df.to_parquet(PROCESSED_DATA_DIR / 'val.parquet', index=False)
    X_test_df.to_parquet(PROCESSED_DATA_DIR / 'test.parquet', index=False)
    
    logging.info("Saving artifacts...")
    joblib.dump(preprocessor, MODELS_DIR / 'preprocessor.joblib')
    joblib.dump(label_encoder, MODELS_DIR / 'label_encoder.joblib')
    
    logging.info(f"Preprocessing finished. Final shapes -> Train: {X_train_df.shape}, Val: {X_val_df.shape}, Test: {X_test_df.shape}")

if __name__ == "__main__":
    main()
