"use client";

import React, { useMemo } from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { CardTitle } from "@/components/ui/typography";
import { PlotlyWrapper } from "@/components/ui/plotly-wrapper";
import { type ThreatTimelinePoint } from "@/mock/intelligence-mock";

export interface ThreatTimelineProps {
  timeline: readonly ThreatTimelinePoint[];
}

/**
 * Real-time Threat Timeline area chart rendering DDoS, PortScan, Botnet, and
 * Brute Force attack trajectories across recent 1-minute intervals.
 */
export function ThreatTimeline({ timeline }: ThreatTimelineProps) {
  const plotData = useMemo(() => {
    const x = timeline.map((pt) => pt.time);
    return [
      {
        x,
        y: timeline.map((pt) => pt.ddos),
        name: "DDoS Flood",
        type: "scatter" as const,
        mode: "lines+markers" as const,
        line: { color: "#ef4444", width: 2.5 },
        fill: "tozeroy" as const,
        fillcolor: "rgba(239, 68, 68, 0.12)",
      },
      {
        x,
        y: timeline.map((pt) => pt.portScan),
        name: "PortScan",
        type: "scatter" as const,
        mode: "lines+markers" as const,
        line: { color: "#f59e0b", width: 2 },
      },
      {
        x,
        y: timeline.map((pt) => pt.bruteForce),
        name: "Brute Force",
        type: "scatter" as const,
        mode: "lines+markers" as const,
        line: { color: "#a855f7", width: 2 },
      },
      {
        x,
        y: timeline.map((pt) => pt.botnet),
        name: "Botnet C2",
        type: "scatter" as const,
        mode: "lines+markers" as const,
        line: { color: "#ec4899", width: 2 },
      },
    ];
  }, [timeline]);

  return (
    <GlassCard variant="default" borderStyle="specular" className="p-5 h-full">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <CardTitle className="text-base sm:text-lg">
          Rolling Threat Timeline (TPS by Attack Family)
        </CardTitle>
        <span className="text-xs font-mono text-sky-400">
          LIVE TELEMETRY WINDOW
        </span>
      </div>

      <div className="h-[220px] sm:h-[260px] pt-3">
        <PlotlyWrapper
          data={plotData}
          layout={{
            autosize: true,
            paper_bgcolor: "transparent",
            plot_bgcolor: "transparent",
            font: { family: "JetBrains Mono, monospace", color: "#94a3b8" },
            margin: { l: 40, r: 15, t: 10, b: 35 },
            xaxis: {
              gridcolor: "rgba(79, 172, 254, 0.08)",
              zerolinecolor: "rgba(79, 172, 254, 0.2)",
            },
            yaxis: {
              gridcolor: "rgba(79, 172, 254, 0.08)",
              zerolinecolor: "rgba(79, 172, 254, 0.2)",
              title: { text: "Events" },
            },
            legend: {
              orientation: "h",
              x: 0,
              y: 1.15,
              bgcolor: "transparent",
              font: { size: 10, color: "#e2e8f0" },
            },
            hovermode: "x unified",
          }}
          config={{ displayModeBar: false, responsive: true }}
        />
      </div>
    </GlassCard>
  );
}
