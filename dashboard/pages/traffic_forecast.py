"""
traffic_forecast.py — Traffic forecasting page for the NetSentry AI dashboard.

Shows:
  - Prophet forecast with confidence intervals
  - Forecast controls (periods, granularity)
  - Refresh / retrain button
"""

from __future__ import annotations

import requests
import streamlit as st

from dashboard.components.charts import forecast_chart


def render(api_url: str, filters: dict):
    """Render the traffic forecast page."""
    st.markdown("## 📈 Traffic Forecast")
    st.caption("Prophet-based network traffic prediction with confidence intervals")

    # ── Controls ──
    col1, col2, col3 = st.columns([2, 2, 1])
    with col1:
        periods = st.slider("Forecast Periods", min_value=10, max_value=300,
                             value=60, step=10, key="forecast_periods")
    with col2:
        granularity = st.selectbox("Granularity", ["1min", "5min", "15min", "1h"],
                                   index=1, key="forecast_gran")
    with col3:
        st.markdown("<br>", unsafe_allow_html=True)
        retrain = st.button("🔄 Retrain", key="retrain_forecast", use_container_width=True)

    # ── Retrain if requested ──
    if retrain:
        with st.spinner("Retraining forecaster on live data…"):
            try:
                resp = requests.post(f"{api_url}/forecast/refresh", timeout=30)
                if resp.ok:
                    result = resp.json()
                    st.success(f"Retrained on {result['trained_on']} records "
                               f"({result['time_series_points']} time-series points)")
                else:
                    st.warning(f"Retrain failed: {resp.json().get('detail', resp.text)}")
            except requests.ConnectionError:
                st.error("Cannot connect to API")
            except Exception as e:
                st.error(f"Error: {e}")

    st.markdown("---")

    # ── Fetch forecast ──
    try:
        resp = requests.get(
            f"{api_url}/forecast",
            params={"periods": periods, "granularity": granularity},
            timeout=15,
        )
        if resp.status_code == 503:
            st.info(
                "**Forecaster not available.**\n\n"
                "The Prophet model hasn't been trained yet. To enable forecasting:\n"
                "1. Start the simulator to generate traffic\n"
                "2. Wait for ≥ 10 predictions to accumulate\n"
                "3. Click **🔄 Retrain** above"
            )
            return
        if not resp.ok:
            st.error(f"API error: {resp.status_code}")
            return

        data = resp.json()
        forecast_data = data.get("forecast", [])
    except requests.ConnectionError:
        st.error("Cannot connect to API. Start the backend first.")
        return
    except Exception as e:
        st.error(f"Error: {e}")
        return

    if not forecast_data:
        st.info("No forecast data available yet.")
        return

    # ── Forecast Chart ──
    fig = forecast_chart(forecast_data)
    st.plotly_chart(fig, use_container_width=True, key="forecast_main")

    # ── Stats ──
    yhat_values = [d["yhat"] for d in forecast_data]
    col1, col2, col3, col4 = st.columns(4)
    col1.metric("Total Points", data.get("total_points", 0))
    col2.metric("Granularity", data.get("granularity", granularity))
    col3.metric("Peak Forecast", f"{max(yhat_values):.0f}" if yhat_values else "N/A")
    col4.metric("Min Forecast", f"{min(yhat_values):.0f}" if yhat_values else "N/A")
