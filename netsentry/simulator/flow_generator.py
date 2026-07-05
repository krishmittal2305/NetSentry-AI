"""
flow_generator.py — Synthetic network flow generator for NetSentry AI.

Generates realistic feature vectors that mimic the trained model's input
schema, using statistical distributions derived from the CICIDS2017 dataset.

Modes:
  1. **Random flows** — sample from configurable distributions
  2. **Attack injection** — generate flows matching specific attack profiles
  3. **Live streaming** — continuously send flows to the FastAPI endpoint

The Scapy integration is used for optional low-level packet crafting and
network interface simulation, but the primary output is feature-vector
dicts that match the model's expected input.

Usage:
    # As a standalone script
    python -m netsentry.simulator.flow_generator --mode stream --rate 5

    # As a library
    from netsentry.simulator.flow_generator import FlowGenerator
    gen = FlowGenerator()
    flow = gen.generate_flow(attack_type="DDoS")
"""

from __future__ import annotations

import argparse
import json
import logging
import random
import sys
import time
from datetime import datetime, timezone
from pathlib import Path
from typing import Optional

import numpy as np

logger = logging.getLogger(__name__)


# ──────────────────────────────────────────────
# Statistical profiles for flow generation
# ──────────────────────────────────────────────
# These are simplified distributions inspired by CICIDS2017 statistics.
# Each profile specifies (mean, std) for key features.

_BENIGN_PROFILE = {
    "Flow Duration": (500000, 300000),
    "Total Fwd Packets": (5, 3),
    "Total Backward Packets": (4, 3),
    "Fwd Packet Length Max": (600, 400),
    "Fwd Packet Length Mean": (200, 150),
    "Bwd Packet Length Max": (800, 500),
    "Bwd Packet Length Mean": (300, 200),
    "Flow Bytes/s": (50000, 30000),
    "Flow Packets/s": (100, 80),
    "Flow IAT Mean": (100000, 80000),
    "Flow IAT Std": (90000, 70000),
    "Fwd IAT Total": (400000, 250000),
    "Fwd IAT Mean": (80000, 60000),
    "Bwd IAT Total": (350000, 200000),
    "Bwd IAT Mean": (70000, 50000),
    "Fwd PSH Flags": (0, 0.1),
    "Fwd Header Length": (200, 100),
    "Bwd Header Length": (180, 90),
    "Fwd Packets/s": (50, 30),
    "Bwd Packets/s": (40, 25),
    "Packet Length Mean": (250, 150),
    "Packet Length Std": (200, 120),
    "Packet Length Variance": (40000, 30000),
    "FIN Flag Count": (1, 0.5),
    "SYN Flag Count": (1, 0.3),
    "RST Flag Count": (0, 0.1),
    "PSH Flag Count": (1, 0.5),
    "ACK Flag Count": (1, 0.3),
    "URG Flag Count": (0, 0.05),
    "Down/Up Ratio": (1, 0.5),
    "Average Packet Size": (300, 180),
    "Avg Fwd Segment Size": (200, 120),
    "Avg Bwd Segment Size": (250, 150),
    "Subflow Fwd Packets": (5, 3),
    "Subflow Fwd Bytes": (1000, 600),
    "Subflow Bwd Packets": (4, 3),
    "Subflow Bwd Bytes": (1200, 700),
    "Init_Win_bytes_forward": (8192, 4096),
    "Init_Win_bytes_backward": (8192, 4096),
    "act_data_pkt_fwd": (3, 2),
    "min_seg_size_forward": (20, 10),
    "Active Mean": (50000, 30000),
    "Active Std": (40000, 25000),
    "Idle Mean": (200000, 150000),
    "Idle Std": (180000, 130000),
}

_DDOS_PROFILE = {
    **_BENIGN_PROFILE,
    "Flow Duration": (100000, 50000),
    "Total Fwd Packets": (50, 30),
    "Fwd Packet Length Max": (1500, 200),
    "Flow Bytes/s": (5000000, 2000000),
    "Flow Packets/s": (5000, 2000),
    "Flow IAT Mean": (200, 100),
    "Fwd IAT Mean": (100, 50),
    "SYN Flag Count": (10, 5),
    "Packet Length Mean": (800, 300),
    "Average Packet Size": (900, 250),
}

_PORTSCAN_PROFILE = {
    **_BENIGN_PROFILE,
    "Flow Duration": (50000, 20000),
    "Total Fwd Packets": (2, 1),
    "Total Backward Packets": (1, 1),
    "Fwd Packet Length Max": (60, 20),
    "Flow Bytes/s": (10000, 5000),
    "Flow Packets/s": (200, 100),
    "SYN Flag Count": (1, 0.2),
    "RST Flag Count": (1, 0.5),
    "Packet Length Mean": (50, 20),
}

_DOS_PROFILE = {
    **_BENIGN_PROFILE,
    "Flow Duration": (200000, 100000),
    "Total Fwd Packets": (20, 10),
    "Fwd Packet Length Max": (1200, 400),
    "Flow Bytes/s": (2000000, 1000000),
    "Flow Packets/s": (2000, 1000),
    "ACK Flag Count": (5, 3),
    "Packet Length Mean": (600, 200),
}

_BRUTE_FORCE_PROFILE = {
    **_BENIGN_PROFILE,
    "Flow Duration": (3000000, 1500000),
    "Total Fwd Packets": (15, 8),
    "Total Backward Packets": (10, 5),
    "Fwd Packet Length Mean": (100, 50),
    "Flow Bytes/s": (5000, 3000),
    "Flow Packets/s": (10, 5),
    "PSH Flag Count": (5, 3),
}

_BOTNET_PROFILE = {
    **_BENIGN_PROFILE,
    "Flow Duration": (8000000, 3000000),
    "Total Fwd Packets": (30, 15),
    "Flow Bytes/s": (20000, 10000),
    "Flow IAT Mean": (300000, 150000),
    "Idle Mean": (500000, 200000),
}

_WEB_ATTACK_PROFILE = {
    **_BENIGN_PROFILE,
    "Flow Duration": (1000000, 500000),
    "Fwd Packet Length Max": (1400, 300),
    "Fwd Packet Length Mean": (500, 200),
    "PSH Flag Count": (3, 2),
    "Flow Bytes/s": (100000, 50000),
}

ATTACK_PROFILES = {
    "Benign": _BENIGN_PROFILE,
    "DDoS": _DDOS_PROFILE,
    "PortScan": _PORTSCAN_PROFILE,
    "DoS": _DOS_PROFILE,
    "Brute Force": _BRUTE_FORCE_PROFILE,
    "Botnet": _BOTNET_PROFILE,
    "Web Attack": _WEB_ATTACK_PROFILE,
}


class FlowGenerator:
    """
    Generate synthetic network flow feature vectors.

    Parameters
    ----------
    feature_names : list[str], optional
        Ordered list of feature names the model expects.
        If not provided, uses the keys from the benign profile.
    attack_ratio : float
        Fraction of generated flows that are attacks (0.0–1.0).
    seed : int
        Random seed for reproducibility.
    """

    def __init__(
        self,
        feature_names: Optional[list[str]] = None,
        attack_ratio: float = 0.3,
        seed: int = 42,
    ):
        self.rng = np.random.default_rng(seed)
        self.attack_ratio = attack_ratio

        if feature_names is None:
            # Try loading from saved feature list
            try:
                from netsentry.preprocessing.feature_selector import load_selected_features
                self.feature_names = load_selected_features()
            except (FileNotFoundError, ImportError):
                self.feature_names = list(_BENIGN_PROFILE.keys())
        else:
            self.feature_names = feature_names

        self.attack_types = [k for k in ATTACK_PROFILES if k != "Benign"]

    def generate_flow(
        self,
        attack_type: Optional[str] = None,
    ) -> dict[str, float]:
        """
        Generate a single flow as a feature dict.

        Parameters
        ----------
        attack_type : str, optional
            Force a specific attack type.  If None, randomly choose
            based on ``attack_ratio``.
        """
        if attack_type is None:
            if self.rng.random() < self.attack_ratio:
                attack_type = self.rng.choice(self.attack_types)
            else:
                attack_type = "Benign"

        profile = ATTACK_PROFILES.get(attack_type, _BENIGN_PROFILE)

        features: dict[str, float] = {}
        for fname in self.feature_names:
            if fname in profile:
                mean, std = profile[fname]
                val = self.rng.normal(mean, std)
                features[fname] = max(0.0, float(val))  # clip negatives
            else:
                features[fname] = max(0.0, float(self.rng.normal(100, 50)))

        return features

    def generate_batch(
        self,
        n: int = 10,
        attack_type: Optional[str] = None,
    ) -> list[dict]:
        """Generate n flows as a list of dicts with features + metadata."""
        batch = []
        for _ in range(n):
            features = self.generate_flow(attack_type=attack_type)
            batch.append({
                "features": features,
                "timestamp": datetime.now(timezone.utc).isoformat(),
            })
        return batch

    def stream_to_api(
        self,
        api_url: str = "http://127.0.0.1:8000/predict/batch",
        batch_size: int = 10,
        interval: float = 1.0,
        max_batches: Optional[int] = None,
    ):
        """
        Continuously stream generated flows to the FastAPI endpoint.

        Parameters
        ----------
        api_url : str
            Batch prediction endpoint URL.
        batch_size : int
            Flows per batch.
        interval : float
            Seconds between batches.
        max_batches : int, optional
            Stop after this many batches (None = run forever).
        """
        import requests

        logger.info("Streaming flows → %s (batch=%d, interval=%.1fs)",
                     api_url, batch_size, interval)

        count = 0
        try:
            while max_batches is None or count < max_batches:
                batch = self.generate_batch(batch_size)
                payload = {"flows": batch, "include_explanation": False}

                try:
                    resp = requests.post(api_url, json=payload, timeout=10)
                    if resp.ok:
                        data = resp.json()
                        classes = [p["predicted_class"] for p in data["predictions"]]
                        threats = [c for c in classes if c != "Benign"]
                        logger.info(
                            "Batch %d | %d flows | %d threats detected | %.0f ms",
                            count + 1, len(classes), len(threats),
                            data["processing_time_ms"],
                        )
                    else:
                        logger.error("API error %d: %s", resp.status_code, resp.text[:200])
                except requests.ConnectionError:
                    logger.error("Cannot connect to API at %s", api_url)

                count += 1
                time.sleep(interval)

        except KeyboardInterrupt:
            logger.info("Streaming stopped by user after %d batches.", count)


# ──────────────────────────────────────────────
# Optional: Scapy packet crafting
# ──────────────────────────────────────────────

def craft_sample_packets(n: int = 5):
    """
    Demonstrate Scapy packet crafting — creates sample SYN / SYN-ACK
    packets to illustrate the networking layer.

    These packets are NOT sent on the wire; they're just constructed
    in memory to show Scapy integration.
    """
    try:
        from scapy.all import IP, TCP, Raw
    except ImportError:
        logger.warning("Scapy not installed — skipping packet crafting demo.")
        return []

    packets = []
    for i in range(n):
        src_ip = f"192.168.1.{random.randint(2, 254)}"
        dst_ip = f"10.0.0.{random.randint(1, 50)}"
        sport = random.randint(1024, 65535)
        dport = random.choice([80, 443, 22, 53, 8080])

        pkt = IP(src=src_ip, dst=dst_ip) / TCP(sport=sport, dport=dport, flags="S")
        packets.append(pkt)
        logger.debug("Crafted: %s:%d → %s:%d [SYN]", src_ip, sport, dst_ip, dport)

    logger.info("Crafted %d sample packets (not sent on wire).", len(packets))
    return packets


# ──────────────────────────────────────────────
# CLI
# ──────────────────────────────────────────────

def main():
    logging.basicConfig(level=logging.INFO, format="%(asctime)s | %(levelname)s | %(message)s")

    parser = argparse.ArgumentParser(description="NetSentry AI — Flow Simulator")
    parser.add_argument("--mode", choices=["generate", "stream", "packets"],
                        default="stream", help="Operating mode")
    parser.add_argument("--batch-size", type=int, default=10)
    parser.add_argument("--interval", type=float, default=1.0,
                        help="Seconds between batches (stream mode)")
    parser.add_argument("--max-batches", type=int, default=None)
    parser.add_argument("--attack-ratio", type=float, default=0.3)
    parser.add_argument("--api-url", default="http://127.0.0.1:8000/predict/batch")
    args = parser.parse_args()

    gen = FlowGenerator(attack_ratio=args.attack_ratio)

    if args.mode == "generate":
        batch = gen.generate_batch(args.batch_size)
        print(json.dumps(batch, indent=2))

    elif args.mode == "stream":
        gen.stream_to_api(
            api_url=args.api_url,
            batch_size=args.batch_size,
            interval=args.interval,
            max_batches=args.max_batches,
        )

    elif args.mode == "packets":
        craft_sample_packets(args.batch_size)


if __name__ == "__main__":
    main()
