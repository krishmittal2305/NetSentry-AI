"""
explainability.py — SHAP explainability page for the NetSentry AI dashboard.

Shows:
  - Global feature importance bar chart (SHAP)
  - Per-class feature importance (selectable)
  - Single-prediction explainer (input a flow and get SHAP breakdown)
"""

from __future__ import annotations

import json
from datetime import datetime, timezone

import requests
import streamlit as st

from dashboard.components.charts import feature_importance_bar


def render(api_url: str, filters: dict):
    """Render the explainability page."""
    st.markdown("## 🔍 Explainability (SHAP)")
    st.caption("Understand why the model makes each prediction — powered by Shapley values")

    tab1, tab2 = st.tabs(["🌍 Global Importance", "🔬 Explain a Flow"])

    # ──────────────────────────────────────────
    # Tab 1: Global Feature Importance
    # ──────────────────────────────────────────
    with tab1:
        st.markdown("### Global Feature Importance")
        st.markdown(
            "Mean absolute SHAP values across all classes and samples. "
            "Higher bars = more influential features."
        )

        # We'll try to load pre-computed SHAP summary from the model dir
        # If not available, show a placeholder
        try:
            from netsentry.config import MODEL_DIR
            shap_path = MODEL_DIR / "shap_summary.json"
            if shap_path.exists():
                shap_data = json.loads(shap_path.read_text())
                global_imp = shap_data.get("global_importance", [])
                per_class = shap_data.get("per_class_importance", {})

                if global_imp:
                    fig = feature_importance_bar(global_imp)
                    st.plotly_chart(fig, use_container_width=True, key="shap_global")

                # Per-class selector
                if per_class:
                    st.markdown("---")
                    st.markdown("### Per-Class Importance")
                    selected_class = st.selectbox(
                        "Select class",
                        list(per_class.keys()),
                        key="shap_class_select",
                    )
                    if selected_class and per_class.get(selected_class):
                        fig = feature_importance_bar(
                            per_class[selected_class],
                            title=f"Feature Importance — {selected_class}",
                        )
                        st.plotly_chart(fig, use_container_width=True, key="shap_per_class")
            else:
                st.info(
                    "**SHAP summary not available.**\n\n"
                    "Run the training pipeline with SHAP analysis enabled, then restart the API."
                )
        except Exception as e:
            st.warning(f"Could not load SHAP data: {e}")

    # ──────────────────────────────────────────
    # Tab 2: Single-flow Explainer
    # ──────────────────────────────────────────
    with tab2:
        st.markdown("### Explain a Single Flow")
        st.markdown(
            "Submit a flow to the API and see which features drove the prediction."
        )

        # Load feature list
        try:
            from netsentry.preprocessing.feature_selector import load_selected_features
            feature_names = load_selected_features()
        except Exception:
            feature_names = []

        if not feature_names:
            st.info("Feature list not available. Train the model first.")
            return

        # Input method
        input_method = st.radio(
            "Input method",
            ["Random from simulator", "Manual JSON"],
            horizontal=True,
            key="explain_input_method",
        )

        flow_features = None

        if input_method == "Random from simulator":
            if st.button("🎲 Generate Random Flow", key="gen_random_flow"):
                try:
                    from netsentry.simulator.flow_generator import FlowGenerator
                    gen = FlowGenerator()
                    flow_features = gen.generate_flow()
                    st.session_state["explain_flow"] = flow_features
                except Exception as e:
                    st.error(f"Simulator error: {e}")

            # Use stored flow if available
            flow_features = st.session_state.get("explain_flow")

        else:
            json_input = st.text_area(
                "Paste feature JSON",
                placeholder='{"feature_name": 123.45, ...}',
                height=150,
                key="explain_json_input",
            )
            if json_input:
                try:
                    flow_features = json.loads(json_input)
                except json.JSONDecodeError:
                    st.error("Invalid JSON")

        # Submit for explanation
        if flow_features and st.button("🔍 Explain", key="submit_explain"):
            with st.spinner("Computing SHAP explanation…"):
                try:
                    payload = {
                        "features": flow_features,
                        "timestamp": datetime.now(timezone.utc).isoformat(),
                    }
                    resp = requests.post(f"{api_url}/predict", json=payload, timeout=15)
                    if resp.ok:
                        result = resp.json()
                        _render_explanation(result)
                    else:
                        st.error(f"API error: {resp.status_code} — {resp.text[:200]}")
                except requests.ConnectionError:
                    st.error("Cannot connect to API")
                except Exception as e:
                    st.error(f"Error: {e}")


def _render_explanation(result: dict):
    """Render SHAP explanation for a single prediction."""
    pred_class = result.get("predicted_class", "Unknown")
    confidence = result.get("confidence", 0)
    explanation = result.get("explanation", {})

    # ── Prediction header ──
    color = "#10b981" if pred_class == "Benign" else "#ef4444"
    st.markdown(f"""
    <div style="
        background: linear-gradient(135deg, {color}15, {color}08);
        border: 1px solid {color}40;
        border-radius: 12px;
        padding: 1.2rem;
        margin: 1rem 0;
    ">
        <div style="display:flex; align-items:center; gap:1rem;">
            <span style="font-size:2rem;">{"✅" if pred_class == "Benign" else "🚨"}</span>
            <div>
                <div style="font-size:1.2rem; font-weight:700; color:{color};">{pred_class}</div>
                <div style="color:#94a3b8; font-size:0.85rem;">Confidence: {confidence:.1%}</div>
            </div>
        </div>
    </div>
    """, unsafe_allow_html=True)

    # ── Natural language explanation ──
    nl = explanation.get("natural_language", "")
    if nl:
        st.markdown("#### 💬 Explanation")
        st.markdown(nl)

    # ── Top features table ──
    top_features = explanation.get("top_features", [])
    if top_features:
        st.markdown("#### 📊 Top Contributing Features")
        for tf in top_features[:10]:
            fname = tf["feature"]
            shap_val = tf["shap_value"]
            direction = "↑" if shap_val > 0 else "↓"
            bar_color = "#ef4444" if shap_val > 0 else "#4facfe"
            bar_width = min(abs(shap_val) * 100, 100)

            st.markdown(f"""
            <div style="
                display: flex;
                align-items: center;
                gap: 0.5rem;
                padding: 0.3rem 0;
                border-bottom: 1px solid rgba(100,116,139,0.1);
            ">
                <span style="min-width:200px; color:#e2e8f0; font-size:0.85rem;">{fname}</span>
                <span style="min-width:60px; color:{bar_color}; font-weight:600; font-size:0.85rem;">
                    {direction} {shap_val:+.4f}
                </span>
                <div style="flex:1; height:8px; background:rgba(100,116,139,0.15); border-radius:4px;">
                    <div style="width:{bar_width}%; height:100%; background:{bar_color}; border-radius:4px;"></div>
                </div>
            </div>
            """, unsafe_allow_html=True)

    # ── Probabilities ──
    probs = result.get("probabilities", {})
    if probs:
        st.markdown("#### 📊 Class Probabilities")
        for cls, prob in sorted(probs.items(), key=lambda x: -x[1]):
            bar_width = prob * 100
            st.markdown(f"""
            <div style="display:flex; align-items:center; gap:0.5rem; padding:0.2rem 0;">
                <span style="min-width:100px; color:#e2e8f0; font-size:0.8rem;">{cls}</span>
                <div style="flex:1; height:6px; background:rgba(100,116,139,0.15); border-radius:3px;">
                    <div style="width:{bar_width}%; height:100%; background:#4facfe; border-radius:3px;"></div>
                </div>
                <span style="min-width:50px; text-align:right; color:#94a3b8; font-size:0.8rem;">
                    {prob:.1%}
                </span>
            </div>
            """, unsafe_allow_html=True)
