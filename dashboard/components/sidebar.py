"""
sidebar.py — Reusable sidebar component for the NetSentry AI dashboard.

Provides filters, controls, and API connection status.
"""

from __future__ import annotations

import streamlit as st
import requests
from datetime import datetime


def render_sidebar(api_url: str = "http://127.0.0.1:8000") -> dict:
    """
    Render the dashboard sidebar and return user-selected filter state.

    Returns
    -------
    dict with keys: api_url, severity_filter, auto_refresh, refresh_rate,
                    theme, max_events
    """
    with st.sidebar:
        # ── Logo / Brand ──
        st.markdown("""
        <div style="text-align:center; padding: 1rem 0;">
            <h1 style="
                background: linear-gradient(135deg, #00f2fe 0%, #4facfe 50%, #a855f7 100%);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                font-size: 1.8rem;
                font-weight: 800;
                margin-bottom: 0;
            ">🛡️ NetSentry AI</h1>
            <p style="color: #94a3b8; font-size: 0.75rem; margin-top: 0.2rem;">
                Threat Intelligence Platform
            </p>
        </div>
        """, unsafe_allow_html=True)

        st.divider()

        # ── API Status ──
        st.markdown("##### 📡 API Connection")
        try:
            resp = requests.get(f"{api_url}/health", timeout=3)
            if resp.ok:
                health = resp.json()
                status_color = "#10b981" if health["status"] == "healthy" else "#f59e0b"
                st.markdown(f"""
                <div style="
                    background: linear-gradient(135deg, rgba(16,185,129,0.1), rgba(16,185,129,0.05));
                    border: 1px solid {status_color}33;
                    border-radius: 8px;
                    padding: 0.6rem;
                    margin-bottom: 0.5rem;
                ">
                    <span style="color: {status_color}; font-weight: 600;">
                        ● {health['status'].upper()}
                    </span>
                    <span style="color: #64748b; font-size: 0.75rem; float: right;">
                        v{health['version']}
                    </span>
                </div>
                """, unsafe_allow_html=True)

                col1, col2, col3 = st.columns(3)
                col1.metric("Model", "✓" if health["model_loaded"] else "✗")
                col2.metric("Pipeline", "✓" if health["pipeline_loaded"] else "✗")
                col3.metric("Forecast", "✓" if health["forecaster_loaded"] else "✗")
            else:
                st.error("API returned error")
        except requests.ConnectionError:
            st.markdown("""
            <div style="
                background: rgba(239,68,68,0.1);
                border: 1px solid rgba(239,68,68,0.3);
                border-radius: 8px;
                padding: 0.6rem;
            ">
                <span style="color: #ef4444; font-weight: 600;">● DISCONNECTED</span>
            </div>
            """, unsafe_allow_html=True)
        except Exception:
            st.warning("Cannot reach API")

        st.divider()

        # ── Filters ──
        st.markdown("##### 🎯 Filters")

        severity_filter = st.multiselect(
            "Severity Level",
            ["critical", "high", "medium", "low"],
            default=["critical", "high", "medium", "low"],
            key="severity_filter",
        )

        max_events = st.slider(
            "Max Events",
            min_value=10, max_value=200, value=50, step=10,
            key="max_events",
        )

        st.divider()

        # ── Auto-refresh ──
        st.markdown("##### ⚡ Live Mode")
        auto_refresh = st.toggle("Auto-refresh", value=True, key="auto_refresh")
        refresh_rate = st.select_slider(
            "Interval (sec)",
            options=[1, 2, 3, 5, 10, 15, 30],
            value=3,
            key="refresh_rate",
        )

        st.divider()

        # ── Info ──
        st.caption(f"Last updated: {datetime.now().strftime('%H:%M:%S')}")
        st.caption("© 2026 NetSentry AI")

    return {
        "api_url": api_url,
        "severity_filter": severity_filter,
        "auto_refresh": auto_refresh,
        "refresh_rate": refresh_rate,
        "max_events": max_events,
    }
