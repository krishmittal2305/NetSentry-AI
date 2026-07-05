"""
charts.py — Reusable Plotly chart builders for the NetSentry AI dashboard.

All charts follow a consistent dark theme with the NetSentry color palette.
"""

from __future__ import annotations

from typing import Any, Optional

import plotly.express as px
import plotly.graph_objects as go
from plotly.subplots import make_subplots

# ──────────────────────────────────────────────
# Color palette
# ──────────────────────────────────────────────
COLORS = {
    "primary": "#4facfe",
    "secondary": "#a855f7",
    "success": "#10b981",
    "danger": "#ef4444",
    "warning": "#f59e0b",
    "info": "#06b6d4",
    "benign": "#10b981",
    "ddos": "#ef4444",
    "dos": "#f97316",
    "portscan": "#f59e0b",
    "brute_force": "#a855f7",
    "botnet": "#ec4899",
    "web_attack": "#8b5cf6",
    "other": "#64748b",
    "bg": "#0f172a",
    "card_bg": "#1e293b",
    "text": "#e2e8f0",
    "muted": "#64748b",
}

THREAT_COLORS = {
    "Benign": COLORS["benign"],
    "DDoS": COLORS["ddos"],
    "DoS": COLORS["dos"],
    "PortScan": COLORS["portscan"],
    "Brute Force": COLORS["brute_force"],
    "Botnet": COLORS["botnet"],
    "Web Attack": COLORS["web_attack"],
    "Other": COLORS["other"],
}

SEVERITY_COLORS = {
    "critical": "#ef4444",
    "high": "#f97316",
    "medium": "#f59e0b",
    "low": "#10b981",
}

# ──────────────────────────────────────────────
# Shared layout
# ──────────────────────────────────────────────
_LAYOUT_BASE = dict(
    template="plotly_dark",
    paper_bgcolor="rgba(0,0,0,0)",
    plot_bgcolor="rgba(0,0,0,0)",
    font=dict(family="Inter, sans-serif", color=COLORS["text"]),
    margin=dict(l=40, r=20, t=50, b=40),
    legend=dict(
        bgcolor="rgba(0,0,0,0)",
        font=dict(size=11),
    ),
)


def _apply_base_layout(fig: go.Figure, title: str = "", height: int = 400) -> go.Figure:
    """Apply the shared dark layout to a figure."""
    fig.update_layout(
        **_LAYOUT_BASE,
        title=dict(text=title, font=dict(size=16, color=COLORS["text"])),
        height=height,
    )
    fig.update_xaxes(gridcolor="rgba(100,116,139,0.15)", zeroline=False)
    fig.update_yaxes(gridcolor="rgba(100,116,139,0.15)", zeroline=False)
    return fig


# ──────────────────────────────────────────────
# Chart builders
# ──────────────────────────────────────────────

def threat_distribution_donut(class_counts: dict[str, int], title: str = "Threat Distribution") -> go.Figure:
    """Donut chart showing attack-type distribution."""
    labels = list(class_counts.keys())
    values = list(class_counts.values())
    colors = [THREAT_COLORS.get(l, COLORS["other"]) for l in labels]

    fig = go.Figure(data=[go.Pie(
        labels=labels,
        values=values,
        hole=0.55,
        marker=dict(colors=colors, line=dict(color=COLORS["bg"], width=2)),
        textinfo="label+percent",
        textfont=dict(size=11),
        hovertemplate="<b>%{label}</b><br>Count: %{value}<br>Share: %{percent}<extra></extra>",
    )])

    fig.update_layout(
        **_LAYOUT_BASE,
        title=dict(text=title, font=dict(size=16)),
        height=350,
        showlegend=True,
        legend=dict(orientation="h", yanchor="bottom", y=-0.15, xanchor="center", x=0.5),
        annotations=[dict(
            text=f"<b>{sum(values)}</b><br>flows",
            x=0.5, y=0.5, font_size=18, font_color=COLORS["text"],
            showarrow=False,
        )],
    )
    return fig


def severity_bar_chart(severity_counts: dict[str, int], title: str = "Alert Severity") -> go.Figure:
    """Horizontal bar chart of severity distribution."""
    levels = ["critical", "high", "medium", "low"]
    counts = [severity_counts.get(l, 0) for l in levels]
    colors = [SEVERITY_COLORS[l] for l in levels]

    fig = go.Figure(data=[go.Bar(
        y=[l.capitalize() for l in levels],
        x=counts,
        orientation="h",
        marker=dict(
            color=colors,
            line=dict(width=0),
            cornerradius=4,
        ),
        text=counts,
        textposition="auto",
        textfont=dict(color="white", size=12),
    )])

    return _apply_base_layout(fig, title, height=250)


def threat_timeline(events: list[dict], title: str = "Threat Timeline") -> go.Figure:
    """Scatter plot of threats over time, colored by class."""
    if not events:
        fig = go.Figure()
        fig.add_annotation(text="No data yet", xref="paper", yref="paper",
                           x=0.5, y=0.5, showarrow=False, font=dict(size=16, color=COLORS["muted"]))
        return _apply_base_layout(fig, title, height=300)

    fig = go.Figure()

    # Group by class
    classes: dict[str, list] = {}
    for e in events:
        cls = e.get("predicted_class", "Unknown")
        classes.setdefault(cls, []).append(e)

    for cls, cls_events in classes.items():
        timestamps = [e["timestamp"] for e in cls_events]
        confidences = [e.get("confidence", 0) for e in cls_events]
        color = THREAT_COLORS.get(cls, COLORS["other"])

        fig.add_trace(go.Scatter(
            x=timestamps,
            y=confidences,
            mode="markers",
            name=cls,
            marker=dict(
                color=color,
                size=8,
                opacity=0.8,
                line=dict(width=1, color="rgba(255,255,255,0.2)"),
            ),
            hovertemplate=(
                f"<b>{cls}</b><br>"
                "Time: %{x}<br>"
                "Confidence: %{y:.2%}<br>"
                "<extra></extra>"
            ),
        ))

    fig.update_yaxes(title_text="Confidence", range=[0, 1.05])
    return _apply_base_layout(fig, title, height=350)


def forecast_chart(
    forecast_data: list[dict],
    title: str = "Traffic Forecast",
) -> go.Figure:
    """
    Line chart with confidence bands for Prophet forecast.
    """
    if not forecast_data:
        fig = go.Figure()
        fig.add_annotation(text="No forecast data", xref="paper", yref="paper",
                           x=0.5, y=0.5, showarrow=False, font=dict(size=16, color=COLORS["muted"]))
        return _apply_base_layout(fig, title, height=400)

    ds = [d["ds"] for d in forecast_data]
    yhat = [d["yhat"] for d in forecast_data]
    lower = [d["yhat_lower"] for d in forecast_data]
    upper = [d["yhat_upper"] for d in forecast_data]

    fig = go.Figure()

    # Confidence band
    fig.add_trace(go.Scatter(
        x=ds + ds[::-1],
        y=upper + lower[::-1],
        fill="toself",
        fillcolor="rgba(79,172,254,0.12)",
        line=dict(width=0),
        name="95% CI",
        hoverinfo="skip",
    ))

    # Forecast line
    fig.add_trace(go.Scatter(
        x=ds, y=yhat,
        mode="lines",
        name="Forecast",
        line=dict(color=COLORS["primary"], width=2.5),
        hovertemplate="<b>%{x}</b><br>Predicted: %{y:.0f} flows<extra></extra>",
    ))

    fig.update_yaxes(title_text="Flow Count")
    return _apply_base_layout(fig, title, height=400)


def confusion_matrix_heatmap(
    cm: list[list[int]],
    class_names: list[str],
    title: str = "Confusion Matrix",
) -> go.Figure:
    """Annotated heatmap of the confusion matrix."""
    fig = go.Figure(data=go.Heatmap(
        z=cm,
        x=class_names,
        y=class_names,
        colorscale=[
            [0, "rgba(15,23,42,0.8)"],
            [0.5, "rgba(79,172,254,0.4)"],
            [1, "rgba(168,85,247,0.8)"],
        ],
        text=[[str(v) for v in row] for row in cm],
        texttemplate="%{text}",
        textfont=dict(size=12, color="white"),
        hovertemplate="True: %{y}<br>Predicted: %{x}<br>Count: %{z}<extra></extra>",
        showscale=True,
        colorbar=dict(title="Count"),
    ))

    fig.update_xaxes(title_text="Predicted", side="bottom")
    fig.update_yaxes(title_text="Actual", autorange="reversed")
    return _apply_base_layout(fig, title, height=450)


def feature_importance_bar(
    importance_data: list[dict],
    title: str = "Global Feature Importance (SHAP)",
) -> go.Figure:
    """Horizontal bar chart of SHAP feature importance."""
    if not importance_data:
        fig = go.Figure()
        return _apply_base_layout(fig, title)

    features = [d["feature"] for d in importance_data][::-1]  # reverse for horizontal
    values = [d["mean_abs_shap"] for d in importance_data][::-1]

    fig = go.Figure(data=go.Bar(
        y=features,
        x=values,
        orientation="h",
        marker=dict(
            color=values,
            colorscale=[[0, COLORS["primary"]], [1, COLORS["secondary"]]],
            cornerradius=3,
        ),
        hovertemplate="<b>%{y}</b><br>Mean |SHAP|: %{x:.4f}<extra></extra>",
    ))

    fig.update_xaxes(title_text="Mean |SHAP Value|")
    return _apply_base_layout(fig, title, height=max(350, len(features) * 22))


def model_metrics_gauge(value: float, title: str, suffix: str = "") -> go.Figure:
    """Gauge chart for a single metric (accuracy, F1, etc.)."""
    color = COLORS["success"] if value >= 0.85 else COLORS["warning"] if value >= 0.7 else COLORS["danger"]

    fig = go.Figure(go.Indicator(
        mode="gauge+number",
        value=value * 100,
        number=dict(suffix="%", font=dict(size=28, color=COLORS["text"])),
        title=dict(text=title, font=dict(size=14, color=COLORS["muted"])),
        gauge=dict(
            axis=dict(range=[0, 100], tickcolor=COLORS["muted"], dtick=25),
            bar=dict(color=color, thickness=0.7),
            bgcolor="rgba(30,41,59,0.5)",
            borderwidth=0,
            steps=[
                dict(range=[0, 70], color="rgba(239,68,68,0.1)"),
                dict(range=[70, 85], color="rgba(245,158,11,0.1)"),
                dict(range=[85, 100], color="rgba(16,185,129,0.1)"),
            ],
        ),
    ))

    fig.update_layout(
        **_LAYOUT_BASE,
        height=200,
        margin=dict(l=20, r=20, t=40, b=20),
    )
    return fig
