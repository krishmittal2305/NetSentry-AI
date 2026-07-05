"""
app.py — Streamlit entry point for the NetSentry AI dashboard.

Run with:
    streamlit run dashboard/app.py

Multi-page layout with:
  1. Live Threat Feed
  2. Traffic Forecast
  3. Model Performance
  4. Explainability (SHAP)
"""

from __future__ import annotations

import sys
from pathlib import Path

import streamlit as st

# Ensure project root is on sys.path so netsentry imports work
PROJECT_ROOT = Path(__file__).resolve().parent.parent
if str(PROJECT_ROOT) not in sys.path:
    sys.path.insert(0, str(PROJECT_ROOT))

# ──────────────────────────────────────────────
# Page config (must be first Streamlit call)
# ──────────────────────────────────────────────
st.set_page_config(
    page_title="NetSentry AI — Threat Intelligence",
    page_icon="🛡️",
    layout="wide",
    initial_sidebar_state="expanded",
)

# ──────────────────────────────────────────────
# Global CSS
# ──────────────────────────────────────────────
st.markdown("""
<style>
    /* ── Import Google Font ── */
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');

    /* ── Base theme ── */
    .stApp {
        background: linear-gradient(180deg, #0f172a 0%, #1a1f3a 50%, #0f172a 100%);
        font-family: 'Inter', sans-serif;
    }

    /* ── Sidebar ── */
    [data-testid="stSidebar"] {
        background: linear-gradient(180deg, #0f172a 0%, #162035 100%);
        border-right: 1px solid rgba(79, 172, 254, 0.1);
    }

    /* ── Header area ── */
    [data-testid="stHeader"] {
        background: transparent;
    }

    /* ── Cards / Containers ── */
    [data-testid="stMetric"] {
        background: linear-gradient(135deg, rgba(30,41,59,0.8), rgba(30,41,59,0.4));
        border: 1px solid rgba(79,172,254,0.1);
        border-radius: 12px;
        padding: 0.8rem;
    }

    [data-testid="stMetricValue"] {
        color: #e2e8f0;
    }

    [data-testid="stMetricLabel"] {
        color: #94a3b8;
    }

    /* ── Tabs ── */
    .stTabs [data-baseweb="tab-list"] {
        gap: 0.5rem;
        background: rgba(30,41,59,0.5);
        border-radius: 12px;
        padding: 0.3rem;
    }

    .stTabs [data-baseweb="tab"] {
        border-radius: 8px;
        color: #94a3b8;
        font-weight: 500;
    }

    .stTabs [aria-selected="true"] {
        background: linear-gradient(135deg, rgba(79,172,254,0.2), rgba(168,85,247,0.2));
        color: #e2e8f0 !important;
    }

    /* ── Buttons ── */
    .stButton > button {
        background: linear-gradient(135deg, #4facfe 0%, #a855f7 100%);
        color: white;
        border: none;
        border-radius: 8px;
        font-weight: 600;
        transition: all 0.2s ease;
    }

    .stButton > button:hover {
        transform: translateY(-1px);
        box-shadow: 0 4px 15px rgba(79,172,254,0.3);
    }

    /* ── Select boxes ── */
    [data-baseweb="select"] {
        background: rgba(30,41,59,0.8);
        border-color: rgba(79,172,254,0.2);
        border-radius: 8px;
    }

    /* ── Dividers ── */
    hr {
        border-color: rgba(79,172,254,0.1) !important;
    }

    /* ── Scrollbar ── */
    ::-webkit-scrollbar {
        width: 6px;
    }
    ::-webkit-scrollbar-track {
        background: #0f172a;
    }
    ::-webkit-scrollbar-thumb {
        background: rgba(79,172,254,0.3);
        border-radius: 3px;
    }

    /* ── Hide Streamlit branding ── */
    #MainMenu {visibility: hidden;}
    footer {visibility: hidden;}

    /* ── Navigation pills ── */
    .nav-pills {
        display: flex;
        gap: 0.5rem;
        padding: 0.5rem;
        background: rgba(30,41,59,0.5);
        border-radius: 12px;
        margin-bottom: 1.5rem;
    }
    .nav-pill {
        padding: 0.5rem 1.2rem;
        border-radius: 8px;
        cursor: pointer;
        font-weight: 500;
        font-size: 0.9rem;
        transition: all 0.2s ease;
        color: #94a3b8;
        text-decoration: none;
    }
    .nav-pill.active {
        background: linear-gradient(135deg, rgba(79,172,254,0.25), rgba(168,85,247,0.25));
        color: #e2e8f0;
    }
    .nav-pill:hover {
        background: rgba(79,172,254,0.1);
        color: #e2e8f0;
    }
</style>
""", unsafe_allow_html=True)


# ──────────────────────────────────────────────
# Auto-refresh
# ──────────────────────────────────────────────
try:
    from streamlit_autorefresh import st_autorefresh
    _HAS_AUTOREFRESH = True
except ImportError:
    _HAS_AUTOREFRESH = False


# ──────────────────────────────────────────────
# Sidebar
# ──────────────────────────────────────────────
from dashboard.components.sidebar import render_sidebar

filters = render_sidebar()
api_url = filters["api_url"]

# Auto-refresh logic
if _HAS_AUTOREFRESH and filters.get("auto_refresh"):
    st_autorefresh(
        interval=filters["refresh_rate"] * 1000,
        limit=None,
        key="dashboard_refresh",
    )


# ──────────────────────────────────────────────
# Navigation
# ──────────────────────────────────────────────
PAGES = {
    "🔴 Threat Feed": "threat_feed",
    "📈 Forecast": "traffic_forecast",
    "🎯 Model Performance": "model_performance",
    "🔍 Explainability": "explainability",
}

# Use Streamlit's built-in radio for navigation
selected_page = st.radio(
    "Navigation",
    list(PAGES.keys()),
    horizontal=True,
    label_visibility="collapsed",
    key="nav_radio",
)

st.markdown("---")

# ──────────────────────────────────────────────
# Page rendering
# ──────────────────────────────────────────────
page_module = PAGES[selected_page]

if page_module == "threat_feed":
    from dashboard.pages.threat_feed import render
    render(api_url, filters)
elif page_module == "traffic_forecast":
    from dashboard.pages.traffic_forecast import render
    render(api_url, filters)
elif page_module == "model_performance":
    from dashboard.pages.model_performance import render
    render(api_url, filters)
elif page_module == "explainability":
    from dashboard.pages.explainability import render
    render(api_url, filters)
