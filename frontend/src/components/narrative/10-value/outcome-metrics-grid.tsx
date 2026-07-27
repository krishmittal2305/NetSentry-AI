"use client";

import React from "react";
import { MetricCard } from "@/components/ui/metric-card";

/**
 * Enterprise Outcome Metrics Grid displaying quantified SOC benefits:
 * false alarm reduction, faster detection, workload savings, and interception rate.
 */
export function OutcomeMetricsGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <MetricCard
        label="False Alarm Reduction"
        value={85.7}
        unit="%"
        decimals={1}
        changeValue="Zero alert fatigue"
        isPositive={true}
        className="border-emerald-500/30 shadow-glow-cyan"
      />

      <MetricCard
        label="Detection Speed Acceleration"
        value={2.8}
        unit="x"
        decimals={1}
        changeValue="0.12 ms vs legacy IDS"
        isPositive={true}
      />

      <MetricCard
        label="Analyst Workload Savings"
        value={68.0}
        unit="%"
        decimals={1}
        changeValue="Automated SHAP briefs"
        isPositive={true}
      />

      <MetricCard
        label="Threat Interception Rate"
        value={99.7}
        unit="%"
        decimals={1}
        changeValue="CICIDS2017 taxonomy"
        isPositive={true}
        className="border-sky-400/30 shadow-specular"
      />
    </div>
  );
}
