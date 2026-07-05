"""
model_performance.py — Model performance dashboard page.

Shows:
  - Accuracy / Macro-F1 / Weighted-F1 gauge charts
  - Per-class precision / recall / F1 table
  - Confusion matrix heatmap
"""

from __future__ import annotations

import requests
import streamlit as st

from dashboard.components.charts import confusion_matrix_heatmap, model_metrics_gauge


def render(api_url: str, filters: dict):
    """Render the model performance page."""
    st.markdown("## 🎯 Model Performance")
    st.caption("Classification metrics from the trained XGBoost threat detector")

    # ── Fetch metrics ──
    try:
        resp = requests.get(f"{api_url}/metrics", timeout=5)
        if not resp.ok:
            st.error(f"API error: {resp.status_code}")
            return
        metrics = resp.json()
    except requests.ConnectionError:
        st.error("Cannot connect to API. Start the backend first.")
        return
    except Exception as e:
        st.error(f"Error: {e}")
        return

    if metrics.get("accuracy", 0) == 0:
        st.info(
            "**No model metrics available.**\n\n"
            "Train the model first by running the training pipeline, then restart the API."
        )
        return

    # ── Gauge Charts ──
    st.markdown("### 📊 Overall Metrics")
    col1, col2, col3 = st.columns(3)

    with col1:
        fig = model_metrics_gauge(metrics["accuracy"], "Accuracy")
        st.plotly_chart(fig, use_container_width=True, key="gauge_acc")
    with col2:
        fig = model_metrics_gauge(metrics["macro_f1"], "Macro F1")
        st.plotly_chart(fig, use_container_width=True, key="gauge_f1")
    with col3:
        fig = model_metrics_gauge(metrics["weighted_f1"], "Weighted F1")
        st.plotly_chart(fig, use_container_width=True, key="gauge_wf1")

    st.markdown("---")

    # ── Per-class Report ──
    report = metrics.get("classification_report")
    if report:
        st.markdown("### 📋 Per-Class Report")

        # Filter out non-class entries
        skip_keys = {"accuracy", "macro avg", "weighted avg"}
        class_data = {k: v for k, v in report.items() if k not in skip_keys and isinstance(v, dict)}

        if class_data:
            # Build styled table
            rows = []
            for cls_name, vals in class_data.items():
                p = vals.get("precision", 0)
                r = vals.get("recall", 0)
                f = vals.get("f1-score", 0)
                s = vals.get("support", 0)
                rows.append(f"""
                <tr>
                    <td style="font-weight:600; color:#e2e8f0;">{cls_name}</td>
                    <td style="color:{_score_color(p)};">{p:.3f}</td>
                    <td style="color:{_score_color(r)};">{r:.3f}</td>
                    <td style="color:{_score_color(f)};">{f:.3f}</td>
                    <td style="color:#94a3b8;">{s:,}</td>
                </tr>
                """)

            table_html = f"""
            <div style="overflow-x:auto;">
            <table style="
                width: 100%;
                border-collapse: collapse;
                font-size: 0.9rem;
            ">
                <thead>
                    <tr style="border-bottom: 2px solid rgba(79,172,254,0.3);">
                        <th style="text-align:left; padding:8px; color:#94a3b8;">Class</th>
                        <th style="text-align:left; padding:8px; color:#94a3b8;">Precision</th>
                        <th style="text-align:left; padding:8px; color:#94a3b8;">Recall</th>
                        <th style="text-align:left; padding:8px; color:#94a3b8;">F1-Score</th>
                        <th style="text-align:left; padding:8px; color:#94a3b8;">Support</th>
                    </tr>
                </thead>
                <tbody>
                    {"".join(rows)}
                </tbody>
            </table>
            </div>
            """
            st.markdown(table_html, unsafe_allow_html=True)

    st.markdown("---")

    # ── Confusion Matrix ──
    cm = metrics.get("confusion_matrix")
    class_names = [k for k in (report or {}).keys()
                   if k not in {"accuracy", "macro avg", "weighted avg"} and isinstance(report.get(k), dict)]

    if cm and class_names:
        st.markdown("### 🔲 Confusion Matrix")
        fig = confusion_matrix_heatmap(cm, class_names)
        st.plotly_chart(fig, use_container_width=True, key="confusion_matrix")


def _score_color(score: float) -> str:
    """Return a color based on a metric score."""
    if score >= 0.9:
        return "#10b981"
    if score >= 0.8:
        return "#4facfe"
    if score >= 0.7:
        return "#f59e0b"
    return "#ef4444"
