#!/usr/bin/env python3
"""
01_eda.py

Performs Exploratory Data Analysis on the NSL-KDD raw dataset.
Generates and saves at least 3 exploratory plots into `docs/eda_plots/`.
"""

import os
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from pathlib import Path

# Setup paths
SCRIPT_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = SCRIPT_DIR.parent.parent
RAW_DATA_DIR = PROJECT_ROOT / "ml" / "data" / "raw" / "nsl-kdd"
PLOTS_DIR = PROJECT_ROOT / "docs" / "eda_plots"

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
    if attack == 'normal': return 'Normal'
    elif attack in DOS_ATTACKS: return 'DoS'
    elif attack in PROBE_ATTACKS: return 'Probe'
    elif attack in R2L_ATTACKS: return 'R2L'
    elif attack in U2R_ATTACKS: return 'U2R'
    return 'Unknown'

def main():
    print("Loading NSL-KDD dataset...")
    df = pd.read_csv(RAW_DATA_DIR / 'KDDTrain+.txt', names=COLUMNS)
    
    df['attack_class'] = df['label'].apply(map_attack_class)
    
    # 1. Class Distribution Plot
    plt.figure(figsize=(10, 6))
    sns.countplot(x='attack_class', data=df, order=['Normal', 'DoS', 'Probe', 'R2L', 'U2R'], palette='viridis')
    plt.title("Attack Class Distribution (Training Set)")
    plt.ylabel("Count")
    plt.xlabel("Attack Family")
    plt.savefig(PLOTS_DIR / '01_class_distribution.png', bbox_inches='tight')
    plt.close()
    
    # 2. Missing Value Report (Console + Plot)
    missing = df.isnull().sum()
    print(f"\nMissing values report:\n{missing[missing > 0]}")
    if missing.sum() == 0:
        print("No missing values found!")
        
    # We will plot protocol counts as another basic statistic
    plt.figure(figsize=(8, 5))
    sns.countplot(x='protocol_type', data=df, palette='Set2')
    plt.title("Protocol Type Counts")
    plt.ylabel("Count")
    plt.xlabel("Protocol")
    plt.savefig(PLOTS_DIR / '02_protocol_counts.png', bbox_inches='tight')
    plt.close()

    # 3. Feature Correlation Overview (Top Numerical Features)
    num_cols = df.select_dtypes(include=[np.number]).columns.tolist()
    if 'difficulty_level' in num_cols:
        num_cols.remove('difficulty_level')
    
    # Calculate correlation matrix for a subset of features to keep it readable
    subset_cols = ['duration', 'src_bytes', 'dst_bytes', 'count', 'srv_count', 'serror_rate', 'rerror_rate']
    corr = df[subset_cols].corr()
    
    plt.figure(figsize=(8, 6))
    sns.heatmap(corr, annot=True, cmap='coolwarm', vmin=-1, vmax=1)
    plt.title("Feature Correlation Heatmap (Subset)")
    plt.savefig(PLOTS_DIR / '03_feature_correlation.png', bbox_inches='tight')
    plt.close()

    # 4. Duration Distribution (Log Scale)
    plt.figure(figsize=(10, 5))
    # Add 1 to avoid log(0)
    sns.histplot(np.log1p(df['duration']), bins=50, kde=True, color='purple')
    plt.title("Flow Duration Distribution (Log Scale)")
    plt.xlabel("Log(Duration + 1)")
    plt.ylabel("Frequency")
    plt.savefig(PLOTS_DIR / '04_duration_distribution.png', bbox_inches='tight')
    plt.close()
    
    print(f"\nSaved 4 EDA plots to {PLOTS_DIR}")
    
    print("\nDataset Summary:")
    print(f"Shape: {df.shape}")
    print("\nClass Balance:")
    print(df['attack_class'].value_counts(normalize=True) * 100)
    
if __name__ == "__main__":
    main()
