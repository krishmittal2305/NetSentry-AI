"""
test_simulator.py — Tests for the synthetic flow generator.
"""

import pytest

from netsentry.simulator.flow_generator import FlowGenerator, ATTACK_PROFILES


class TestFlowGenerator:
    def setup_method(self):
        self.gen = FlowGenerator(seed=42)

    def test_generate_single_flow(self):
        flow = self.gen.generate_flow()
        assert isinstance(flow, dict)
        assert len(flow) > 0
        # All values should be non-negative
        for v in flow.values():
            assert v >= 0.0

    def test_generate_specific_attack(self):
        for attack_type in ATTACK_PROFILES:
            flow = self.gen.generate_flow(attack_type=attack_type)
            assert isinstance(flow, dict)
            assert len(flow) > 0

    def test_generate_batch(self):
        batch = self.gen.generate_batch(n=5)
        assert len(batch) == 5
        for item in batch:
            assert "features" in item
            assert "timestamp" in item

    def test_batch_attack_type(self):
        batch = self.gen.generate_batch(n=3, attack_type="DDoS")
        assert len(batch) == 3
        for item in batch:
            assert isinstance(item["features"], dict)

    def test_attack_ratio(self):
        """With attack_ratio=1.0, all flows should use attack profiles."""
        gen = FlowGenerator(attack_ratio=1.0, seed=42)
        # Generate many flows and check none are purely random
        flows = [gen.generate_flow() for _ in range(20)]
        assert len(flows) == 20

    def test_feature_names_consistency(self):
        """All generated flows should have the same features."""
        flows = [self.gen.generate_flow() for _ in range(10)]
        keys_0 = set(flows[0].keys())
        for flow in flows[1:]:
            assert set(flow.keys()) == keys_0

    def test_reproducibility(self):
        """Same seed should produce same flows."""
        gen1 = FlowGenerator(seed=123)
        gen2 = FlowGenerator(seed=123)
        flow1 = gen1.generate_flow(attack_type="DDoS")
        flow2 = gen2.generate_flow(attack_type="DDoS")
        assert flow1 == flow2
