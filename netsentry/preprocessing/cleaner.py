"""
cleaner.py — Raw data cleaning for CICIDS2017 and NSL-KDD datasets.

Responsibilities:
  - Load raw CSVs and handle encoding / column-name inconsistencies
  - Replace infinity values with NaN
  - Drop rows where the label is missing
  - Downcast float64 → float32 and int64 → int32 to save memory
  - Strip whitespace from string columns (CIC datasets have trailing spaces)
  - Map detailed attack labels to coarser families via config.ATTACK_FAMILY_MAP
  - Persist cleaned data as parquet for fast downstream loading
"""

from __future__ import annotations

import logging
from pathlib import Path
from typing import Optional

import numpy as np
import pandas as pd

from netsentry.config import (
    ATTACK_FAMILY_MAP,
    CICIDS2017_FILES,
    DROP_COLUMNS,
    LABEL_COLUMN,
    PROCESSED_DIR,
    RAW_DIR,
)

logger = logging.getLogger(__name__)


# ──────────────────────────────────────────────
# Utility helpers
# ──────────────────────────────────────────────

def _strip_columns(df: pd.DataFrame) -> pd.DataFrame:
    """Normalize column names: strip whitespace, replace spaces."""
    df.columns = df.columns.str.strip()
    return df


def _replace_inf(df: pd.DataFrame) -> pd.DataFrame:
    """Replace ±inf with NaN so they can be imputed or dropped."""
    return df.replace([np.inf, -np.inf], np.nan)


def _downcast_numerics(df: pd.DataFrame) -> pd.DataFrame:
    """Reduce memory footprint by downcasting numeric columns."""
    float_cols = df.select_dtypes(include=["float64"]).columns
    int_cols = df.select_dtypes(include=["int64"]).columns

    for col in float_cols:
        df[col] = pd.to_numeric(df[col], downcast="float")
    for col in int_cols:
        df[col] = pd.to_numeric(df[col], downcast="integer")
    return df


def _drop_useless_columns(df: pd.DataFrame) -> pd.DataFrame:
    """Drop columns that leak info or are not useful for ML."""
    to_drop = [c for c in DROP_COLUMNS if c in df.columns]
    if to_drop:
        logger.info("Dropping columns: %s", to_drop)
        df = df.drop(columns=to_drop)
    return df


def _map_labels(df: pd.DataFrame, label_col: str = LABEL_COLUMN) -> pd.DataFrame:
    """
    Apply two transformations to the label column:
      1. Strip whitespace
      2. Map raw labels → attack family (Benign, DDoS, DoS, …)
    """
    df[label_col] = df[label_col].astype(str).str.strip()
    df["attack_family"] = df[label_col].map(ATTACK_FAMILY_MAP).fillna("Other")
    return df


# ──────────────────────────────────────────────
# Public API
# ──────────────────────────────────────────────

def load_and_clean_cicids2017(
    raw_dir: Optional[Path] = None,
    *,
    max_files: Optional[int] = None,
    sample_frac: Optional[float] = None,
) -> pd.DataFrame:
    """
    Load, concatenate, and clean all CICIDS2017 CSV files.

    Parameters
    ----------
    raw_dir : Path, optional
        Directory containing the raw CSVs (default: ``data/raw/cicids2017``).
    max_files : int, optional
        Limit the number of CSV files loaded (useful for quick iteration).
    sample_frac : float, optional
        If set, randomly sample this fraction of rows from each file to
        reduce memory usage during development.

    Returns
    -------
    pd.DataFrame
        Cleaned and concatenated dataframe with an ``attack_family`` column.
    """
    raw_dir = raw_dir or (RAW_DIR / "cicids2017")
    file_list = list(CICIDS2017_FILES.values())
    if max_files:
        file_list = file_list[:max_files]

    frames: list[pd.DataFrame] = []
    for fname in file_list:
        fpath = raw_dir / fname
        if not fpath.exists():
            logger.warning("File not found, skipping: %s", fpath)
            continue
        logger.info("Loading %s …", fname)
        df = pd.read_csv(fpath, encoding="utf-8", low_memory=False)
        df = _strip_columns(df)

        if sample_frac and 0 < sample_frac < 1:
            df = df.sample(frac=sample_frac, random_state=42)

        frames.append(df)

    if not frames:
        raise FileNotFoundError(
            f"No CICIDS2017 CSVs found in {raw_dir}. "
            "Run `python data/download_data.py --dataset cicids2017` first."
        )

    combined = pd.concat(frames, ignore_index=True)
    logger.info("Combined shape: %s", combined.shape)

    # ── Cleaning pipeline ──
    combined = _drop_useless_columns(combined)
    combined = _replace_inf(combined)

    # Drop rows where label is missing
    combined = combined.dropna(subset=[LABEL_COLUMN])

    # Drop rows with excessive NaNs (>50 % of features missing)
    threshold = int(0.5 * combined.shape[1])
    combined = combined.dropna(thresh=threshold)

    # Fill remaining NaNs with column median (numeric only)
    numeric_cols = combined.select_dtypes(include=[np.number]).columns
    combined[numeric_cols] = combined[numeric_cols].fillna(combined[numeric_cols].median())

    combined = _map_labels(combined)
    combined = _downcast_numerics(combined)

    logger.info("Cleaned shape: %s  |  Memory: %.1f MB",
                combined.shape, combined.memory_usage(deep=True).sum() / 1e6)
    return combined


def load_and_clean_nsl_kdd(raw_dir: Optional[Path] = None) -> tuple[pd.DataFrame, pd.DataFrame]:
    """
    Load and clean NSL-KDD train + test sets.

    Returns (train_df, test_df) with an ``attack_family`` column.
    """
    raw_dir = raw_dir or (RAW_DIR / "nsl-kdd")

    # NSL-KDD column header (41 features + label + difficulty)
    col_file = raw_dir / "columns.txt"
    if col_file.exists():
        columns = col_file.read_text().strip().split("\n")
    else:
        raise FileNotFoundError(
            "columns.txt not found. Run `python data/download_data.py --dataset nsl-kdd` first."
        )

    dfs = {}
    for split, fname in [("train", "KDDTrain+.txt"), ("test", "KDDTest+.txt")]:
        fpath = raw_dir / fname
        if not fpath.exists():
            raise FileNotFoundError(f"{fpath} not found.")
        df = pd.read_csv(fpath, names=columns, header=None)
        df = _strip_columns(df)

        # Map 39 sub-attack types → 5 families
        NSL_FAMILY = {
            "normal": "Benign",
            # DoS
            "back": "DoS", "land": "DoS", "neptune": "DoS", "pod": "DoS",
            "smurf": "DoS", "teardrop": "DoS", "apache2": "DoS", "udpstorm": "DoS",
            "processtable": "DoS", "mailbomb": "DoS",
            # Probe
            "satan": "Probe", "ipsweep": "Probe", "nmap": "Probe", "portsweep": "Probe",
            "mscan": "Probe", "saint": "Probe",
            # R2L
            "guess_passwd": "R2L", "ftp_write": "R2L", "imap": "R2L", "phf": "R2L",
            "multihop": "R2L", "warezmaster": "R2L", "warezclient": "R2L",
            "spy": "R2L", "xlock": "R2L", "xsnoop": "R2L", "snmpguess": "R2L",
            "snmpgetattack": "R2L", "httptunnel": "R2L", "sendmail": "R2L",
            "named": "R2L", "worm": "R2L",
            # U2R
            "buffer_overflow": "U2R", "loadmodule": "U2R", "rootkit": "U2R",
            "perl": "U2R", "sqlattack": "U2R", "xterm": "U2R", "ps": "U2R",
        }
        df["attack_family"] = df["label"].str.strip().map(NSL_FAMILY).fillna("Other")

        # Drop difficulty column (not a real feature)
        if "difficulty_level" in df.columns:
            df = df.drop(columns=["difficulty_level"])

        df = _replace_inf(df)
        df = _downcast_numerics(df)
        dfs[split] = df

    return dfs["train"], dfs["test"]


def save_cleaned(df: pd.DataFrame, name: str, out_dir: Optional[Path] = None) -> Path:
    """Save a cleaned dataframe as parquet."""
    out_dir = out_dir or PROCESSED_DIR
    out_dir.mkdir(parents=True, exist_ok=True)
    path = out_dir / f"{name}.parquet"
    df.to_parquet(path, index=False, engine="pyarrow")
    logger.info("Saved %s (%d rows, %.1f MB)", path.name, len(df),
                path.stat().st_size / 1e6)
    return path


# ──────────────────────────────────────────────
# CLI convenience
# ──────────────────────────────────────────────
if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO, format="%(levelname)s | %(message)s")

    print("Cleaning CICIDS2017 …")
    try:
        cic = load_and_clean_cicids2017()
        save_cleaned(cic, "cicids2017_clean")
        print("  Label distribution:")
        print(cic["attack_family"].value_counts().to_string())
    except FileNotFoundError as e:
        print(f"  ⚠ Skipped: {e}")

    print("\nCleaning NSL-KDD …")
    try:
        train, test = load_and_clean_nsl_kdd()
        save_cleaned(train, "nsl_kdd_train")
        save_cleaned(test, "nsl_kdd_test")
    except FileNotFoundError as e:
        print(f"  ⚠ Skipped: {e}")
