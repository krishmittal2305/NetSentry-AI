"use client";

import React from "react";
import { MetricCard } from "@/components/ui/metric-card";
import { type ModelPerformanceMetrics } from "@/mock/analytics-mock";

export interface PerformanceKpiGridProps {
  metrics: ModelPerformanceMetrics;
}

/**
 * Enterprise AI Model Evaluation KPI Grid displaying 8 precision metrics:
 * Macro-F1, Accuracy, Precision, Recall, ROC AUC, Latency, FP, and FN counts.
 */
export function PerformanceKpiGrid({ metrics }: PerformanceKpiGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <MetricCard
        label="Macro-F1 Score"
        value={metrics.macroF1Pct}
        unit="%"
        decimals={1}
        changeValue={metrics.isProduction ? "+1.6% vs baseline" : "Baseline"}
        isPositive={true}
        className="border-sky-400/30 shadow-glow-cyan"
      />

      <MetricCard
        label="Classification Accuracy"
        value={metrics.accuracyPct}
        unit="%"
        decimals={1}
        changeValue="1,000,000 samples"
        isPositive={true}
      />

      <MetricCard
        label="Precision (PPV)"
        value={metrics.precisionPct}
        unit="%"
        decimals={1}
        changeValue={`FP: ${metrics.falsePositivesCount}`}
        isPositive={true}
      />

      <MetricCard
        label="Recall (Sensitivity)"
        value={metrics.recallPct}
        unit="%"
        decimals={1}
        changeValue={`FN: ${metrics.falseNegativesCount}`}
        isPositive={true}
      />

      <MetricCard
        label="ROC AUC Score"
        value={metrics.rocAuc}
        decimals={3}
        changeValue="Near-perfect AUC"
        isPositive={true}
      />

      <MetricCard
        label="Inference Latency"
        value={metrics.inferenceLatencyMs}
        unit="ms"
        decimals={2}
        changeValue="Per-packet DPI"
        isPositive={metrics.isProduction}
      />

      <MetricCard
        label="False Positives (FP)"
        value={metrics.falsePositivesCount}
        unit="events"
        changeValue="0.0012% false alarm"
        isPositive={metrics.isProduction}
        className={metrics.falsePositivesCount > 50 ? "border-amber-500/30" : ""}
      />

      <MetricCard
        label="False Negatives (FN)"
        value={metrics.falseNegativesCount}
        unit="events"
        changeValue="99.7% detection rate"
        isPositive={metrics.isProduction}
        className={metrics.falseNegativesCount > 50 ? "border-red-500/30" : ""}
      />
    </div>
  );
}
