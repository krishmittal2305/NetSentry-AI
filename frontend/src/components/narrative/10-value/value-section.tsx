"use client";

import React from "react";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionTitle, BodyLarge } from "@/components/ui/typography";
import { WorkflowPipelineFlow } from "./workflow-pipeline-flow";
import { OutcomeMetricsGrid } from "./outcome-metrics-grid";

/**
 * Section 10: Enterprise Value & The Modern SOC Workflow
 * Illustrates outcomes rather than features: Faster detection, Explainable AI,
 * Reduced analyst workload, Capacity forecasting, Local-first deployment, and
 * Enterprise-ready architecture.
 */
export function ValueSection() {
  return (
    <SectionWrapper
      id="10-value"
      background="elevated"
      className="py-24 md:py-32"
    >
      {/* Section Header */}
      <div className="max-w-4xl space-y-4 mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-xs font-mono text-emerald-400">
          <span>10 / ENTERPRISE VALUE — THE MODERN SOC WORKFLOW</span>
        </div>
        <SectionTitle>
          Outcomes over features. How NetSentry AI transforms enterprise defense.
        </SectionTitle>
        <BodyLarge>
          Traditional intrusion detection tools generate thousands of opaque false
          alarms, forcing analysts to manually triage alerts. NetSentry AI integrates
          sub-millisecond XGBoost classification, exact SHAP causal explanations,
          and Prophet-ARIMA capacity forecasting into a unified, local-first
          workflow that cuts analyst workload by 68%.
        </BodyLarge>
      </div>

      {/* Quantified Outcome KPI Grid */}
      <div className="mb-8">
        <OutcomeMetricsGrid />
      </div>

      {/* Animated 7-Step Enterprise SOC Process Flow */}
      <div>
        <WorkflowPipelineFlow />
      </div>
    </SectionWrapper>
  );
}
