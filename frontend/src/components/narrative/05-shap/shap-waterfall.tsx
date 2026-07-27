"use client";

import React, { useMemo } from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { CardTitle } from "@/components/ui/typography";
import { PlotlyWrapper } from "@/components/ui/plotly-wrapper";
import { type ShapExplanationProfile } from "@/mock/shap-mock";

export interface ShapWaterfallProps {
  profile: ShapExplanationProfile;
}

/**
 * Interactive SHAP Waterfall chart rendering exact game-theoretic Shapley contributions
 * from Base Probability (14.2%) to Predicted Output Probability (99.7%).
 */
export function ShapWaterfall({ profile }: ShapWaterfallProps) {
  const plotData = useMemo(() => {
    const xLabels = [
      "Base Probability",
      ...profile.features.map((f) => f.featureName),
      "Output Probability",
    ];

    const measure: ("absolute" | "relative" | "total")[] = [
      "absolute",
      ...profile.features.map(() => "relative" as const),
      "total",
    ];

    const yValues = [
      profile.baseProbability,
      ...profile.features.map((f) => f.shapValue * 10), // Scaled to % uplift for visual clarity
      profile.outputProbability,
    ];

    return [
      {
        type: "waterfall" as const,
        orientation: "v" as const,
        measure,
        x: xLabels,
        textposition: "outside" as const,
        text: yValues.map((val, idx) =>
          idx === 0 || idx === yValues.length - 1
            ? `${val.toFixed(1)}%`
            : val > 0
            ? `+${val.toFixed(1)}%`
            : `${val.toFixed(1)}%`
        ),
        y: yValues,
        connector: {
          line: {
            color: "rgba(79, 172, 254, 0.4)",
            width: 1.5,
            dash: "dot",
          },
        },
        decreasing: {
          marker: { color: "#4facfe" }, // Blue for negative benign feature contribution
        },
        increasing: {
          marker: { color: "#ef4444" }, // Red for positive attack feature contribution
        },
        totals: {
          marker: { color: "#a855f7" }, // Purple for total predicted probability
        },
      },
    ];
  }, [profile]);

  return (
    <GlassCard variant="default" borderStyle="specular" className="p-5 h-full">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div>
          <CardTitle className="text-base sm:text-lg">
            Shapley Additive Waterfall Chart (Phi_i Attribution)
          </CardTitle>
          <div className="text-xs font-mono text-slate-400 mt-0.5">
            Base Expectation: {profile.baseProbability}% → Predicted:{" "}
            {profile.outputProbability}%
          </div>
        </div>
        <span className="text-xs font-mono text-sky-400">
          GAME-THEORETIC SHAP
        </span>
      </div>

      <div className="h-[280px] sm:h-[340px] pt-4">
        <PlotlyWrapper
          data={plotData}
          layout={{
            autosize: true,
            paper_bgcolor: "transparent",
            plot_bgcolor: "transparent",
            font: { family: "JetBrains Mono, monospace", color: "#94a3b8" },
            margin: { l: 45, r: 20, t: 25, b: 65 },
            xaxis: {
              gridcolor: "rgba(79, 172, 254, 0.08)",
              zerolinecolor: "rgba(79, 172, 254, 0.2)",
              tickangle: -20,
            },
            yaxis: {
              gridcolor: "rgba(79, 172, 254, 0.08)",
              zerolinecolor: "rgba(79, 172, 254, 0.2)",
              title: { text: "Probability (%)" },
            },
            showlegend: false,
          }}
          config={{ displayModeBar: false, responsive: true }}
        />
      </div>
    </GlassCard>
  );
}
