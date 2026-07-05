#!/usr/bin/env python3
"""
Download and prepare public IDS datasets for NetSentry AI.

Supports:
  - CICIDS2017    (primary)
  - NSL-KDD       (lightweight benchmark)

Usage:
    python data/download_data.py --dataset cicids2017
    python data/download_data.py --dataset nsl-kdd
    python data/download_data.py --all
"""

import argparse
import sys
import zipfile
from pathlib import Path
from urllib.request import urlretrieve

from tqdm import tqdm

# ---------------------------------------------------------------------------
# Resolve project paths without importing netsentry (keep script standalone)
# ---------------------------------------------------------------------------
SCRIPT_DIR = Path(__file__).resolve().parent
RAW_DIR = SCRIPT_DIR / "raw"
RAW_DIR.mkdir(parents=True, exist_ok=True)


# ---------------------------------------------------------------------------
# Download helpers
# ---------------------------------------------------------------------------
class _DownloadProgressBar(tqdm):
    """tqdm wrapper that hooks into urlretrieve's reporthook."""

    def update_to(self, blocks=1, block_size=1, total_size=None):
        if total_size is not None:
            self.total = total_size
        self.update(blocks * block_size - self.n)


def _download(url: str, dest: Path) -> Path:
    """Download a file with a progress bar; skip if already exists."""
    if dest.exists():
        print(f"  [skip] {dest.name} already exists")
        return dest
    print(f"  [download] {url}")
    with _DownloadProgressBar(unit="B", unit_scale=True, miniters=1, desc=dest.name) as t:
        urlretrieve(url, filename=str(dest), reporthook=t.update_to)
    return dest


def _unzip(zip_path: Path, dest_dir: Path) -> None:
    """Extract a ZIP archive into dest_dir."""
    print(f"  [unzip] {zip_path.name} → {dest_dir}")
    with zipfile.ZipFile(zip_path, "r") as zf:
        zf.extractall(dest_dir)


# ---------------------------------------------------------------------------
# Dataset fetchers
# ---------------------------------------------------------------------------

# ---------- CICIDS2017 ----------
# The UNB CIC hosts the CSV files.  These URLs may change — check
# https://www.unb.ca/cic/datasets/ids-2017.html for updated mirrors.

CICIDS2017_BASE = (
    "https://iscxdownloads.cs.unb.ca/iscxdownloads/CICIDS2017/TrafficLabelling/"
)

CICIDS2017_FILES = [
    "Monday-WorkingHours.pcap_ISCX.csv",
    "Tuesday-WorkingHours.pcap_ISCX.csv",
    "Wednesday-workingHours.pcap_ISCX.csv",
    "Thursday-WorkingHours-Morning-WebAttacks.pcap_ISCX.csv",
    "Thursday-WorkingHours-Afternoon-Infilteration.pcap_ISCX.csv",
    "Friday-WorkingHours-Morning.pcap_ISCX.csv",
    "Friday-WorkingHours-Afternoon-PortScan.pcap_ISCX.csv",
    "Friday-WorkingHours-Afternoon-DDos.pcap_ISCX.csv",
]


def download_cicids2017() -> None:
    """Download all 8 CICIDS2017 CSV files."""
    print("\n━━━ CICIDS2017 ━━━")
    dest = RAW_DIR / "cicids2017"
    dest.mkdir(exist_ok=True)
    for fname in CICIDS2017_FILES:
        _download(CICIDS2017_BASE + fname, dest / fname)
    print("  ✓ CICIDS2017 ready\n")


# ---------- NSL-KDD ----------
NSL_KDD_URL = "https://raw.githubusercontent.com/defcom17/NSL_KDD/master/"
NSL_KDD_FILES = ["KDDTrain+.txt", "KDDTest+.txt"]

# Column names for NSL-KDD (the text files have no header row)
NSL_KDD_COLUMNS = [
    "duration", "protocol_type", "service", "flag", "src_bytes", "dst_bytes",
    "land", "wrong_fragment", "urgent", "hot", "num_failed_logins", "logged_in",
    "num_compromised", "root_shell", "su_attempted", "num_root",
    "num_file_creations", "num_shells", "num_access_files",
    "num_outbound_cmds", "is_host_login", "is_guest_login", "count",
    "srv_count", "serror_rate", "srv_serror_rate", "rerror_rate",
    "srv_rerror_rate", "same_srv_rate", "diff_srv_rate",
    "srv_diff_host_rate", "dst_host_count", "dst_host_srv_count",
    "dst_host_same_srv_rate", "dst_host_diff_srv_rate",
    "dst_host_same_src_port_rate", "dst_host_srv_diff_host_rate",
    "dst_host_serror_rate", "dst_host_srv_serror_rate",
    "dst_host_rerror_rate", "dst_host_srv_rerror_rate",
    "label", "difficulty_level",
]


def download_nsl_kdd() -> None:
    """Download NSL-KDD train + test files."""
    print("\n━━━ NSL-KDD ━━━")
    dest = RAW_DIR / "nsl-kdd"
    dest.mkdir(exist_ok=True)
    for fname in NSL_KDD_FILES:
        _download(NSL_KDD_URL + fname, dest / fname)

    # Write column header file for convenience
    col_file = dest / "columns.txt"
    if not col_file.exists():
        col_file.write_text("\n".join(NSL_KDD_COLUMNS))
    print("  ✓ NSL-KDD ready\n")


# ---------------------------------------------------------------------------
# CLI
# ---------------------------------------------------------------------------
DATASET_MAP = {
    "cicids2017": download_cicids2017,
    "nsl-kdd": download_nsl_kdd,
}


def main():
    parser = argparse.ArgumentParser(description="Download IDS datasets for NetSentry AI")
    parser.add_argument(
        "--dataset",
        choices=list(DATASET_MAP.keys()),
        help="Which dataset to download",
    )
    parser.add_argument("--all", action="store_true", help="Download all datasets")
    args = parser.parse_args()

    if args.all:
        for fn in DATASET_MAP.values():
            fn()
    elif args.dataset:
        DATASET_MAP[args.dataset]()
    else:
        parser.print_help()
        sys.exit(1)

    print("Done!  Raw data saved to:", RAW_DIR)


if __name__ == "__main__":
    main()
