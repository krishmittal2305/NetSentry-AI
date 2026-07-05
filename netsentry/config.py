"""
Centralized configuration for NetSentry AI.

All paths, constants, hyper-parameters, and feature lists live here so every
module references one source of truth.
"""

from pathlib import Path

# ──────────────────────────────────────────────
# Paths
# ──────────────────────────────────────────────
PROJECT_ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = PROJECT_ROOT / "data"
RAW_DIR = DATA_DIR / "raw"
PROCESSED_DIR = DATA_DIR / "processed"
MODEL_DIR = PROJECT_ROOT / "models"

# Ensure key directories exist at import time
for _d in (RAW_DIR, PROCESSED_DIR, MODEL_DIR):
    _d.mkdir(parents=True, exist_ok=True)

# ──────────────────────────────────────────────
# Dataset URLs
# ──────────────────────────────────────────────
CICIDS2017_FILES = {
    "Monday":    "Monday-WorkingHours.pcap_ISCX.csv",
    "Tuesday":   "Tuesday-WorkingHours.pcap_ISCX.csv",
    "Wednesday": "Wednesday-workingHours.pcap_ISCX.csv",
    "Thursday_morning": "Thursday-WorkingHours-Morning-WebAttacks.pcap_ISCX.csv",
    "Thursday_afternoon": "Thursday-WorkingHours-Afternoon-Infilteration.pcap_ISCX.csv",
    "Friday_morning": "Friday-WorkingHours-Morning.pcap_ISCX.csv",
    "Friday_afternoon_portscan": "Friday-WorkingHours-Afternoon-PortScan.pcap_ISCX.csv",
    "Friday_afternoon_ddos": "Friday-WorkingHours-Afternoon-DDos.pcap_ISCX.csv",
}

NSL_KDD_TRAIN = "KDDTrain+.txt"
NSL_KDD_TEST = "KDDTest+.txt"

# ──────────────────────────────────────────────
# Preprocessing
# ──────────────────────────────────────────────
LABEL_COLUMN = "Label"

# Columns known to be useless or leak information
DROP_COLUMNS = ["Flow ID", "Source IP", "Source Port", "Destination IP",
                "Destination Port", "Timestamp", "SimillarHTTP"]

# Rare classes to merge into "Other" (< 100 samples typically)
RARE_CLASSES = {"Heartbleed", "Infiltration", "Web Attack \x96 Sql Injection"}

# Attack-family grouping for coarse-grained classification
ATTACK_FAMILY_MAP = {
    "BENIGN": "Benign",
    "DDoS": "DDoS",
    "PortScan": "PortScan",
    "DoS slowloris": "DoS",
    "DoS Slowhttptest": "DoS",
    "DoS Hulk": "DoS",
    "DoS GoldenEye": "DoS",
    "FTP-Patator": "Brute Force",
    "SSH-Patator": "Brute Force",
    "Bot": "Botnet",
    "Web Attack \x96 Brute Force": "Web Attack",
    "Web Attack \x96 XSS": "Web Attack",
    "Web Attack \x96 Sql Injection": "Web Attack",
    "Heartbleed": "Other",
    "Infiltration": "Other",
}

# Correlation threshold for dropping redundant features
CORRELATION_THRESHOLD = 0.95

# ──────────────────────────────────────────────
# Model hyper-parameters (defaults — tuned later)
# ──────────────────────────────────────────────
XGB_PARAMS = {
    "n_estimators": 500,
    "max_depth": 8,
    "learning_rate": 0.05,
    "subsample": 0.8,
    "colsample_bytree": 0.8,
    "min_child_weight": 5,
    "tree_method": "hist",       # fast histogram-based
    "eval_metric": "mlogloss",
    "random_state": 42,
    "n_jobs": -1,
}

LGBM_PARAMS = {
    "n_estimators": 500,
    "max_depth": 8,
    "learning_rate": 0.05,
    "subsample": 0.8,
    "colsample_bytree": 0.8,
    "min_child_weight": 5,
    "random_state": 42,
    "n_jobs": -1,
    "verbose": -1,
}

# ──────────────────────────────────────────────
# Forecaster
# ──────────────────────────────────────────────
FORECAST_GRANULARITY = "5min"   # resample flows into 5-minute bins
FORECAST_HORIZON = 60           # predict 60 periods ahead
FORECAST_TARGET = "flow_count"  # metric to forecast

# ──────────────────────────────────────────────
# API / Dashboard
# ──────────────────────────────────────────────
API_HOST = "127.0.0.1"
API_PORT = 8000
API_BASE_URL = f"http://{API_HOST}:{API_PORT}"

DASHBOARD_PORT = 8501
REFRESH_INTERVAL_MS = 3000      # dashboard auto-refresh (3 s)

# ──────────────────────────────────────────────
# Simulator
# ──────────────────────────────────────────────
SIMULATOR_SEND_INTERVAL = 1.0   # seconds between batches
SIMULATOR_BATCH_SIZE = 10       # flows per batch
