"use client";

import React, { useMemo } from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { CardTitle } from "@/components/ui/typography";
import { PlotlyWrapper } from "@/components/ui/plotly-wrapper";
import { type ConfusionMatrixData } from "@/mock/analytics-mock";

export interface ConfusionMatrixChartProps {
  matrix: ConfusionMatrixData;
  modelName: string;
}

/**
 * Interactive 2x2 Enterprise Confusion Matrix Heatmap visualizing True Positives,
 * False Positives, True Negatives, and False Negatives across 1,000,000 validation samples.
 */
export function ConfusionMatrixChart({
  matrix,
  modelName,
}: ConfusionMatrixChartProps) {
  const plotData = useMemo(() => {
    const zValues = [
      [matrix.trueNegatives, matrix.falsePositives],
      [matrix.falseNegatives, matrix.truePositives],
    ];

    const textValues = [
      [
        `TN: ${matrix.trueNegatives.toLocaleString()} (${(
          (matrix.trueNegatives / matrix.totalSamples) *
          100
        ).toFixed(2)}%)`,
        `FP: ${matrix.falsePositives.toLocaleString()} (${(
          (matrix.falsePositives / matrix.totalSamples) *
          100
        ).toFixed(4)}%)`,
      ],
      [
        `FN: ${matrix.falseNegatives.toLocaleString()} (${(
          (matrix.falseNegatives / matrix.totalSamples) *
          100
        ).toFixed(4)}%)`,
        `TP: ${matrix.truePositives.toLocaleString()} (${(
          (matrix.truePositives / matrix.totalSamples) *
          100
        ).toFixed(2)}%)`,
      ],
    ];

    return [
      {
        z: zValues,
        x: ["Predicted Benign", "Predicted Threat"],
        y: ["Actual Benign", "Actual Threat"],
        text: textValues as any,
        texttemplate: "%{text}",
        hoverinfo: "text" as const,
        type: "heatmap" as const,
        colorscale: [
          [0, "#0f172a"],
          [0.1, "#1e3a8a"],
          [0.5, "#0284c7"],
          [1, "#10b981"],
        ] as any,
        showscale: false,
      },
    ];
  }, [matrix]);

  return (
    <GlassCard
      variant="default"
      borderStyle="specular"
      className="p-5 sm:p-6 h-full"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800">
        <div>
          <CardTitle className="text-base sm:text-lg">
            2x2 Classification Confusion Matrix
          </CardTitle>
          <div className="text-xs font-mono text-slate-400 mt-0.5">
            Validation across 1,000,000 CICIDS2017 network flows ({modelName})
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>ZERO ALERT FATIGUE</span>
        </div>
      </div>

      <div className="h-[280px] sm:h-[320px] pt-4">
        <PlotlyWrapper
          data={plotData}
          layout={{
            autosize: true,
            paper_bgcolor: "transparent",
            plot_bgcolor: "transparent",
            font: { family: "JetBrains Mono, monospace", color: "#e2e8f0" },
            margin: { l: 110, r: 20, t: 20, b: 50 },
            xaxis: {
              title: { text: "Predicted Threat Class" },
              side: "bottom" as const,
              tickfont: { size: 12, color: "#94a3b8" },
            },
            yaxis: {
              title: { text: "Actual Ground Truth" },
              autorange: "reversed" as const,
              tickfont: { size: 12, color: "#94a3b8" },
            },
          }}
          config={{ displayModeBar: false, responsive: true }}
        />
      </div>
    </GlassCard>
  );
}
