"use client";

import React, { useState } from "react";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionTitle, BodyLarge } from "@/components/ui/typography";
import { ModelSelector } from "./model-selector";
import { PerformanceKpiGrid } from "./performance-kpi-grid";
import { ConfusionMatrixChart } from "./confusion-matrix-chart";
import { RocPrCharts } from "./roc-pr-charts";
import { ResourceMonitor } from "./resource-monitor";
import {
  type ModelType,
  MODEL_PERFORMANCE_DATA,
  CONFUSION_MATRICES,
} from "@/mock/analytics-mock";

/**
 * Section 09: Model Performance & Enterprise AI Analytics
 * Demonstrates technical credibility with interactive confusion matrices,
 * ROC / PR trade-off curves, resource monitors, and XGBoost vs LightGBM benchmarks.
 */
export function AnalyticsSection() {
  const [selectedModel, setSelectedModel] = useState<ModelType>("XGBOOST");

  const metrics = MODEL_PERFORMANCE_DATA[selectedModel];
  const matrix = CONFUSION_MATRICES[selectedModel];

  return (
    <SectionWrapper
      id="09-analytics"
      background="canvas"
      className="py-24 md:py-32"
    >
      {/* Section Header */}
      <div className="max-w-4xl space-y-4 mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-xs font-mono text-purple-400">
          <span>09 / AI MODEL PERFORMANCE — ENTERPRISE INFERENCE DIAGNOSTICS</span>
        </div>
        <SectionTitle>
          Zero alert fatigue. Mathematical proof of XGBoost superiority.
        </SectionTitle>
        <BodyLarge>
          Traditional intrusion detection systems drown SOC analysts in false
          positives. NetSentry AI delivers a 99.4% macro-F1 score across
          1,000,000 validation flows, achieving sub-millisecond inference and
          reducing false alarms by 85.7% compared to baseline boosting models.
        </BodyLarge>
      </div>

      {/* Model Selector Bar */}
      <div className="mb-8">
        <ModelSelector
          selectedModel={selectedModel}
          onSelectModel={setSelectedModel}
        />
      </div>

      {/* 8-Card AI Performance KPI Grid */}
      <div className="mb-8">
        <PerformanceKpiGrid metrics={metrics} />
      </div>

      {/* Main Grid: Confusion Matrix (6 Cols) vs ROC/PR Charts (6 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-8">
        <div className="lg:col-span-6">
          <ConfusionMatrixChart
            matrix={matrix}
            modelName={metrics.modelName}
          />
        </div>
        <div className="lg:col-span-6">
          <RocPrCharts selectedModel={selectedModel} />
        </div>
      </div>

      {/* Hardware Resource Monitor & Benchmark Comparison Table */}
      <div>
        <ResourceMonitor metrics={metrics} />
      </div>
    </SectionWrapper>
  );
}
