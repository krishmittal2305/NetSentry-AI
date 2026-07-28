"use client";

import React from "react";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { WorkflowPipelineFlow } from "./workflow-pipeline-flow";
import { OutcomeMetricsGrid } from "./outcome-metrics-grid";

/**
 * Enterprise Value — Outcomes over features.
 */
export function ValueSection() {
  return (
    <SectionWrapper
      id="enterprise-value"
      background="elevated"
      className="py-24 md:py-32"
    >
      {/* Section Header */}
      <div className="max-w-3xl space-y-5 mb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-xs font-medium text-emerald-400">
          Enterprise Ready
        </div>
        <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white leading-tight">
          Built for Security Operations Centers
          <br />
          <span className="text-slate-400">that can't afford downtime.</span>
        </h2>
        <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-2xl">
          NetSentry AI cuts analyst workload by 68% with autonomous triage,
          causal explanations for every alert, and capacity forecasting that
          prevents outages before they happen.
        </p>
      </div>

      {/* KPI Grid */}
      <div className="mb-10">
        <OutcomeMetricsGrid />
      </div>

      {/* Workflow Pipeline */}
      <div>
        <WorkflowPipelineFlow />
      </div>
    </SectionWrapper>
  );
}
