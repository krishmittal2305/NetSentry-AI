#!/usr/bin/env python3
"""
download_nslkdd.py

Downloads the NSL-KDD dataset (Train and Test txt files) from a stable 
public GitHub mirror into the `ml/data/raw/nsl-kdd` directory.
"""

import os
import sys
import logging
from pathlib import Path
import requests
from tqdm import tqdm

# Configure logging
logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(levelname)s - %(message)s")

# Public mirror for NSL-KDD text files
MIRROR_BASE_URL = "https://raw.githubusercontent.com/defcom17/NSL_KDD/master/"
FILES_TO_DOWNLOAD = [
    "KDDTrain+.txt",
    "KDDTest+.txt"
]

def download_file(url: str, dest_path: Path):
    """Downloads a file from url to dest_path with a tqdm progress bar."""
    if dest_path.exists():
        logging.info(f"File {dest_path.name} already exists. Skipping download.")
        return

    logging.info(f"Downloading {url} ...")
    try:
        response = requests.get(url, stream=True, timeout=15)
        response.raise_for_status()
        
        total_size = int(response.headers.get('content-length', 0))
        
        with open(dest_path, "wb") as file, tqdm(
            desc=dest_path.name,
            total=total_size,
            unit='iB',
            unit_scale=True,
            unit_divisor=1024,
        ) as bar:
            for data in response.iter_content(chunk_size=1024):
                size = file.write(data)
                bar.update(size)
                
        logging.info(f"Successfully downloaded {dest_path.name}")
        
    except requests.exceptions.RequestException as e:
        logging.error(f"Failed to download {url}: {e}")
        # Clean up partial file if it exists
        if dest_path.exists():
            dest_path.unlink()
        sys.exit(1)

def main():
    # Resolve project paths relative to this script's location
    # This assumes the script is inside `netsentry-ai/scripts/`
    script_dir = Path(__file__).resolve().parent
    raw_data_dir = script_dir.parent / "ml" / "data" / "raw" / "nsl-kdd"
    
    # Create the target directory if it doesn't exist
    raw_data_dir.mkdir(parents=True, exist_ok=True)
    
    for filename in FILES_TO_DOWNLOAD:
        url = MIRROR_BASE_URL + filename
        dest_path = raw_data_dir / filename
        download_file(url, dest_path)
        
    logging.info(f"NSL-KDD dataset ready at: {raw_data_dir}")

if __name__ == "__main__":
    main()
