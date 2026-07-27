"use client";

import React, { useMemo } from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { CardTitle } from "@/components/ui/typography";
import { PlotlyWrapper } from "@/components/ui/plotly-wrapper";
import {
  type TimeSeriesPoint,
  type ForecastSummaryMetrics,
} from "@/mock/forecast-mock";

export interface ForecastChartProps {
  series: readonly TimeSeriesPoint[];
  summary: ForecastSummaryMetrics;
}

/**
 * Enterprise Predictive Traffic Forecasting chart rendering historical telemetry,
 * Prophet 60-period forward trajectory, 95% confidence intervals, and saturation threshold.
 */
export function ForecastChart({ series, summary }: ForecastChartProps) {
  const plotData = useMemo(() => {
    const historicalPts = series.filter((p) => p.actualTps !== undefined);
    const forecastPts = series.filter((p) => p.predictedTps !== undefined);

    const histX = historicalPts.map((p) => p.timestamp);
    const histY = historicalPts.map((p) => p.actualTps!);

    const foreX = forecastPts.map((p) => p.timestamp);
    const foreY = forecastPts.map((p) => p.predictedTps!);
    const upperY = forecastPts.map((p) => p.upperBound!);
    const lowerY = forecastPts.map((p) => p.lowerBound!);

    return [
      // Upper Bound (Invisible line for filling)
      {
        x: foreX,
        y: upperY,
        name: "95% Upper Bound",
        type: "scatter" as const,
        mode: "lines" as const,
        line: { color: "transparent" },
        showlegend: false,
        hoverinfo: "skip" as const,
      },
      // Lower Bound (Fills to upper bound)
      {
        x: foreX,
        y: lowerY,
        name: "Prophet Confidence Interval",
        type: "scatter" as const,
        mode: "lines" as const,
        fill: "tonexty" as const,
        fillcolor: "rgba(16, 185, 129, 0.12)",
        line: { color: "transparent" },
        showlegend: true,
      },
      // Historical Actual Traffic Line
      {
        x: histX,
        y: histY,
        name: "Historical Ingress (Actual TPS)",
        type: "scatter" as const,
        mode: "lines" as const,
        line: { color: "#4facfe", width: 3 },
      },
      // Predicted Future Forecast Line
      {
        x: foreX,
        y: foreY,
        name: "Prophet Forecast Line (yhat)",
        type: "scatter" as const,
        mode: "lines" as const,
        line: {
          color: "#10b981",
          width: 3,
          dash: "dot" as const,
        },
      },
      // Saturation Threshold Horizontal Line
      {
        x: series.map((p) => p.timestamp),
        y: series.map(() => summary.saturationThresholdTps),
        name: "24,000 TPS Saturation Limit",
        type: "scatter" as const,
        mode: "lines" as const,
        line: { color: "#ef4444", width: 1.5, dash: "dash" as const },
      },
    ];
  }, [series, summary]);

  return (
    <GlassCard
      variant="default"
      borderStyle="specular"
      className="p-5 sm:p-6 h-full"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800">
        <div>
          <CardTitle className="text-lg sm:text-xl">
            60-Period Predictive Ingress Forecast & Saturation Horizon
          </CardTitle>
          <div className="text-xs font-mono text-slate-400 mt-0.5">
            Past 5 Hours Historical Telemetry → Next 5 Hours Prophet AI Trajectory
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-mono text-emerald-400 font-bold">
            PROPHET ARIMA HYBRID
          </span>
        </div>
      </div>

      <div className="h-[320px] sm:h-[400px] pt-4">
        <PlotlyWrapper
          data={plotData}
          layout={{
            autosize: true,
            paper_bgcolor: "transparent",
            plot_bgcolor: "transparent",
            font: { family: "JetBrains Mono, monospace", color: "#94a3b8" },
            margin: { l: 55, r: 25, t: 15, b: 50 },
            xaxis: {
              gridcolor: "rgba(79, 172, 254, 0.08)",
              zerolinecolor: "rgba(79, 172, 254, 0.2)",
              title: { text: "Time Horizon (UTC)" },
              tickangle: -35,
              nticks: 12,
            },
            yaxis: {
              gridcolor: "rgba(79, 172, 254, 0.08)",
              zerolinecolor: "rgba(79, 172, 254, 0.2)",
              title: { text: "Packet Ingress (TPS)" },
            },
            legend: {
              orientation: "h",
              x: 0,
              y: 1.12,
              bgcolor: "transparent",
              font: { size: 11, color: "#e2e8f0" },
            },
            hovermode: "x unified",
          }}
          config={{ displayModeBar: false, responsive: true }}
        />
      </div>
    </GlassCard>
  );
}
