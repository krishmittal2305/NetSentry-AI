"""
threat_feed.py — Live threat feed page for the NetSentry AI dashboard.

Shows:
  - Real-time threat event table with severity badges
  - Threat distribution donut chart
  - Severity breakdown bar chart
  - Threat timeline scatter
"""

from __future__ import annotations

from collections import Counter

import requests
import streamlit as st

from dashboard.components.charts import (
    severity_bar_chart,
    threat_distribution_donut,
    threat_timeline,
)


def render(api_url: str, filters: dict):
    """Render the threat feed page."""
    st.markdown("## 🔴 Live Threat Feed")
    st.caption("Real-time network threat detections from the classification engine")

    # Fetch recent predictions
    try:
        resp = requests.get(
            f"{api_url}/predict/recent",
            params={"limit": filters.get("max_events", 50)},
            timeout=5,
        )
        if not resp.ok:
            st.error(f"API error: {resp.status_code}")
            return
        data = resp.json()
        threats = data.get("threats", [])
    except requests.ConnectionError:
        st.error("Cannot connect to API. Start the backend: `uvicorn netsentry.api.main:app`")
        return
    except Exception as e:
        st.error(f"Error: {e}")
        return

    # Apply severity filter
    sev_filter = set(filters.get("severity_filter", []))
    if sev_filter:
        threats = [t for t in threats if t.get("severity") in sev_filter]

    if not threats:
        st.info("No threats detected yet. Start the simulator to generate traffic.")
        return

    # ── KPI Cards ──
    total = len(threats)
    attacks = [t for t in threats if t["predicted_class"] != "Benign"]
    critical = sum(1 for t in threats if t.get("severity") == "critical")
    high = sum(1 for t in threats if t.get("severity") == "high")

    col1, col2, col3, col4 = st.columns(4)
    with col1:
        st.markdown(_kpi_card("Total Events", str(total), "#4facfe", "📊"), unsafe_allow_html=True)
    with col2:
        st.markdown(_kpi_card("Attacks", str(len(attacks)), "#ef4444", "⚠️"), unsafe_allow_html=True)
    with col3:
        st.markdown(_kpi_card("Critical", str(critical), "#ef4444", "🔴"), unsafe_allow_html=True)
    with col4:
        st.markdown(_kpi_card("High", str(high), "#f97316", "🟠"), unsafe_allow_html=True)

    st.markdown("<br>", unsafe_allow_html=True)

    # ── Charts Row ──
    chart_col1, chart_col2 = st.columns([3, 2])

    with chart_col1:
        class_counts = Counter(t["predicted_class"] for t in threats)
        fig = threat_distribution_donut(dict(class_counts))
        st.plotly_chart(fig, use_container_width=True, key="threat_donut")

    with chart_col2:
        sev_counts = Counter(t.get("severity", "medium") for t in threats)
        fig = severity_bar_chart(dict(sev_counts))
        st.plotly_chart(fig, use_container_width=True, key="severity_bar")

    # ── Timeline ──
    st.markdown("### 📈 Threat Timeline")
    fig = threat_timeline(threats)
    st.plotly_chart(fig, use_container_width=True, key="timeline")

    # ── Event Table ──
    st.markdown("### 📋 Recent Events")
    for t in threats[:30]:
        sev = t.get("severity", "medium")
        sev_color = {"critical": "#ef4444", "high": "#f97316",
                     "medium": "#f59e0b", "low": "#10b981"}.get(sev, "#64748b")

        cls = t["predicted_class"]
        conf = t.get("confidence", 0)
        ts = t.get("timestamp", "")[:19]

        st.markdown(f"""
        <div style="
            background: linear-gradient(135deg, rgba(30,41,59,0.8), rgba(30,41,59,0.5));
            border-left: 3px solid {sev_color};
            border-radius: 8px;
            padding: 0.6rem 1rem;
            margin-bottom: 0.4rem;
            display: flex;
            align-items: center;
            gap: 1rem;
        ">
            <span style="
                background: {sev_color}22;
                color: {sev_color};
                padding: 2px 8px;
                border-radius: 4px;
                font-size: 0.7rem;
                font-weight: 700;
                text-transform: uppercase;
                min-width: 60px;
                text-align: center;
            ">{sev}</span>
            <span style="color: #e2e8f0; font-weight: 600; min-width: 100px;">{cls}</span>
            <span style="color: #94a3b8; font-size: 0.8rem;">Conf: {conf:.1%}</span>
            <span style="color: #64748b; font-size: 0.75rem; margin-left: auto;">{ts}</span>
        </div>
        """, unsafe_allow_html=True)


def _kpi_card(label: str, value: str, color: str, icon: str) -> str:
    """Generate HTML for a KPI metric card."""
    return f"""
    <div style="
        background: linear-gradient(135deg, {color}15, {color}08);
        border: 1px solid {color}30;
        border-radius: 12px;
        padding: 1rem;
        text-align: center;
    ">
        <div style="font-size: 1.5rem;">{icon}</div>
        <div style="font-size: 1.6rem; font-weight: 700; color: {color};">{value}</div>
        <div style="font-size: 0.75rem; color: #94a3b8; margin-top: 0.2rem;">{label}</div>
    </div>
    """
