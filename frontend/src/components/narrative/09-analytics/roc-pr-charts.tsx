"use client";

import React, { useState, useMemo } from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { CardTitle } from "@/components/ui/typography";
import { PlotlyWrapper } from "@/components/ui/plotly-wrapper";
import {
  ROC_CURVES,
  PR_CURVES,
  type ModelType,
} from "@/mock/analytics-mock";
import { cn } from "@/utils/cn";

type ChartTab = "ROC" | "PR" | "TIMELINE";

export interface RocPrChartsProps {
  selectedModel: ModelType;
}

/**
 * Interactive Model Diagnostics suite rendering ROC Curves (AUC = 0.998),
 * Precision-Recall trade-off curves, and multi-epoch validation timelines.
 */
export function RocPrCharts({ selectedModel }: RocPrChartsProps) {
  const [activeTab, setActiveTab] = useState<ChartTab>("ROC");

  const plotData = useMemo(() => {
    if (activeTab === "ROC") {
      const xg = ROC_CURVES.XGBOOST;
      const lgb = ROC_CURVES.LIGHTGBM;

      return [
        {
          x: xg.map((p) => p.falsePositiveRate),
          y: xg.map((p) => p.truePositiveRate),
          name: "XGBoost v2.4 (AUC = 0.998)",
          type: "scatter" as const,
          mode: "lines+markers" as const,
          line: { color: "#38bdf8", width: 3 },
          marker: { size: 6, color: "#38bdf8" },
        },
        {
          x: lgb.map((p) => p.falsePositiveRate),
          y: lgb.map((p) => p.truePositiveRate),
          name: "LightGBM Baseline (AUC = 0.985)",
          type: "scatter" as const,
          mode: "lines" as const,
          line: { color: "#94a3b8", width: 2, dash: "dot" as const },
        },
        {
          x: [0, 1],
          y: [0, 1],
          name: "Random Guess (AUC = 0.500)",
          type: "scatter" as const,
          mode: "lines" as const,
          line: { color: "#475569", width: 1.5, dash: "dash" as const },
        },
      ];
    }

    if (activeTab === "PR") {
      const xg = PR_CURVES.XGBOOST;
      const lgb = PR_CURVES.LIGHTGBM;

      return [
        {
          x: xg.map((p) => p.recall),
          y: xg.map((p) => p.precision),
          name: "XGBoost v2.4 Precision/Recall",
          type: "scatter" as const,
          mode: "lines+markers" as const,
          line: { color: "#10b981", width: 3 },
          marker: { size: 6, color: "#10b981" },
        },
        {
          x: lgb.map((p) => p.recall),
          y: lgb.map((p) => p.precision),
          name: "LightGBM Baseline",
          type: "scatter" as const,
          mode: "lines" as const,
          line: { color: "#94a3b8", width: 2, dash: "dot" as const },
        },
      ];
    }

    // Evaluation Timeline across 10 Training Epochs
    const epochs = Array.from({ length: 10 }, (_, i) => `Epoch ${i + 1}`);
    const xgF1 = [91.2, 94.5, 96.8, 97.9, 98.6, 99.0, 99.2, 99.3, 99.4, 99.4];
    const lgbF1 = [89.4, 92.1, 94.2, 95.8, 96.6, 97.2, 97.5, 97.7, 97.8, 97.8];

    return [
      {
        x: epochs,
        y: xgF1,
        name: "XGBoost Macro-F1 (%)",
        type: "scatter" as const,
        mode: "lines+markers" as const,
        line: { color: "#38bdf8", width: 3 },
        marker: { size: 6, color: "#38bdf8" },
      },
      {
        x: epochs,
        y: lgbF1,
        name: "LightGBM Macro-F1 (%)",
        type: "scatter" as const,
        mode: "lines+markers" as const,
        line: { color: "#a855f7", width: 2.5 },
        marker: { size: 5, color: "#a855f7" },
      },
    ];
  }, [activeTab]);

  return (
    <GlassCard
      variant="default"
      borderStyle="specular"
      className="p-5 sm:p-6 h-full"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div>
          <CardTitle className="text-base sm:text-lg">
            {activeTab === "ROC"
              ? "Receiver Operating Characteristic (ROC Curve)"
              : activeTab === "PR"
              ? "Precision-Recall (PR) Trade-off Curve"
              : "10-Epoch Validation F1 Convergence Timeline"}
          </CardTitle>
          <div className="text-xs font-mono text-slate-400 mt-0.5">
            Active inspection: {selectedModel} validation profile
          </div>
        </div>

        {/* Chart Tab Switcher */}
        <div className="flex items-center bg-slate-950 rounded-button border border-slate-800 p-1">
          {(["ROC", "PR", "TIMELINE"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-3 py-1 rounded-sm text-xs font-mono font-semibold transition-all cursor-pointer",
                activeTab === tab
                  ? "bg-sky-500 text-slate-950 shadow-glow-cyan"
                  : "text-slate-400 hover:text-white"
              )}
            >
              {tab === "ROC" ? "ROC CURVE" : tab === "PR" ? "PR CURVE" : "EPOCH TIMELINE"}
            </button>
          ))}
        </div>
      </div>

      <div className="h-[280px] sm:h-[320px] pt-4">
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
              title: {
                text:
                  activeTab === "ROC"
                    ? "False Positive Rate (FPR)"
                    : activeTab === "PR"
                    ? "Recall (True Positive Rate)"
                    : "Training Epoch",
              },
            },
            yaxis: {
              gridcolor: "rgba(79, 172, 254, 0.08)",
              zerolinecolor: "rgba(79, 172, 254, 0.2)",
              title: {
                text:
                  activeTab === "ROC"
                    ? "True Positive Rate (TPR)"
                    : activeTab === "PR"
                    ? "Precision (PPV)"
                    : "Validation Macro-F1 (%)",
              },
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
