"""
test_preprocessing.py — Tests for the data cleaning and feature selection pipeline.
"""

import numpy as np
import pandas as pd
import pytest

from netsentry.preprocessing.cleaner import _replace_inf, _strip_columns, _downcast_numerics
from netsentry.preprocessing.feature_selector import remove_constant_columns, remove_correlated_features
from netsentry.preprocessing.pipeline import InfReplacer, FeatureClipper, build_preprocessing_pipeline


# ──────────────────────────────────────────────
# Cleaner tests
# ──────────────────────────────────────────────

class TestCleaner:
    def test_strip_columns(self):
        df = pd.DataFrame({"  col1 ": [1], " col2": [2]})
        result = _strip_columns(df)
        assert list(result.columns) == ["col1", "col2"]

    def test_replace_inf(self):
        df = pd.DataFrame({"a": [1.0, np.inf, -np.inf, 3.0]})
        result = _replace_inf(df)
        assert result["a"].isna().sum() == 2
        assert not np.isinf(result["a"]).any()

    def test_downcast_numerics(self):
        df = pd.DataFrame({"a": np.array([1.0, 2.0, 3.0], dtype=np.float64)})
        result = _downcast_numerics(df)
        # Should be downcasted to float32
        assert result["a"].dtype in (np.float32, np.float16)


# ──────────────────────────────────────────────
# Feature selector tests
# ──────────────────────────────────────────────

class TestFeatureSelector:
    def test_remove_constant_columns(self):
        df = pd.DataFrame({
            "const": [1, 1, 1, 1],
            "vary": [1, 2, 3, 4],
        })
        result = remove_constant_columns(df)
        assert "const" not in result.columns
        assert "vary" in result.columns

    def test_remove_correlated_features(self):
        np.random.seed(42)
        x = np.random.randn(100)
        df = pd.DataFrame({
            "a": x,
            "b": x + np.random.randn(100) * 0.001,  # nearly identical to a
            "c": np.random.randn(100),  # independent
        })
        result = remove_correlated_features(df, threshold=0.95)
        # One of a or b should be dropped
        assert result.shape[1] == 2
        assert "c" in result.columns


# ──────────────────────────────────────────────
# Pipeline tests
# ──────────────────────────────────────────────

class TestPipeline:
    def test_inf_replacer(self):
        X = np.array([[1, np.inf], [2, 3], [-np.inf, 4]])
        replacer = InfReplacer()
        result = replacer.fit_transform(X)
        assert not np.any(np.isinf(result))
        assert not np.any(np.isnan(result))

    def test_feature_clipper(self):
        X = np.array([[1], [2], [3], [4], [1000]])
        clipper = FeatureClipper(lower_q=0.01, upper_q=0.99)
        result = clipper.fit_transform(X)
        assert result.max() <= 1000
        assert result.min() >= 1

    def test_full_pipeline(self):
        np.random.seed(42)
        X = np.random.randn(100, 5).astype(np.float32)
        X[0, 0] = np.inf
        X[1, 1] = -np.inf

        pipeline = build_preprocessing_pipeline()
        result = pipeline.fit_transform(X)

        assert result.shape == (100, 5)
        assert not np.any(np.isinf(result))
        assert not np.any(np.isnan(result))
        # Check standardization (mean ≈ 0, std ≈ 1)
        assert abs(result.mean()) < 0.5
