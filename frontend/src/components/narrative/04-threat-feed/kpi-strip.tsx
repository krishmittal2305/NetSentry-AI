"use client";

import React from "react";
import { ShieldAlert, Activity, Cpu, Percent, Radio } from "lucide-react";
import { MetricCard } from "@/components/ui/metric-card";
import { type IntelligenceKpis } from "@/mock/intelligence-mock";

export interface KpiStripProps {
  kpis: IntelligenceKpis;
  isLive: boolean;
  onToggleLive: () => void;
}

/**
 * Enterprise SOC KPI Strip displaying real-time metrics with hardware-accelerated
 * number counting, live telemetry stream indicator, and status chips.
 */
export function KpiStrip({ kpis, isLive, onToggleLive }: KpiStripProps) {
  return (
    <div className="space-y-4">
      {/* Top Banner Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-3.5 rounded-widget bg-slate-900/60 border border-slate-800 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleLive}
            className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-950 border border-sky-400/30 hover:border-sky-400 transition-colors text-xs font-mono select-none"
          >
            <span className="relative flex h-2 w-2">
              {isLive && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              )}
              <span
                className={`relative inline-flex rounded-full h-2 w-2 ${
                  isLive ? "bg-emerald-500" : "bg-slate-500"
                }`}
              />
            </span>
            <span className="text-slate-200 font-semibold">
              {isLive ? "STREAM: LIVE (1 SEC POLLING)" : "STREAM: PAUSED"}
            </span>
          </button>

          <span className="text-xs font-mono text-slate-400 hidden sm:inline-block">
            INGRESS: LONDON_SOC / NYC_CORE / ZURICH_VAULT
          </span>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
          <span className="flex items-center gap-1.5">
            <Radio className="w-3.5 h-3.5 text-sky-400" />
            <span>XGBOOST CORE v2.4 (LOCAL)</span>
          </span>
          <span className="hidden md:inline-block text-emerald-400">
            AUTO-MITIGATION {kpis.autoMitigationRate}%
          </span>
        </div>
      </div>

      {/* 4-Column KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          label="Active Threats Flagged"
          value={kpis.activeThreatsCount}
          unit="events"
          changeValue="Live"
          isPositive={false}
          className="border-red-500/30 shadow-glow-threat"
        />
        <MetricCard
          label="Live Ingress TPS"
          value={kpis.liveIngressTps}
          unit="flows/s"
          changeValue="4.2%"
          isPositive={true}
          className="border-sky-400/30 shadow-glow-cyan"
        />
        <MetricCard
          label="XGBoost Macro-F1 Score"
          value={kpis.macroF1Score}
          unit="%"
          decimals={1}
          changeValue="0.1%"
          isPositive={true}
        />
        <MetricCard
          label="Threat Anomaly Ratio"
          value={kpis.anomalyRatio * 100}
          unit="%"
          decimals={1}
          changeValue="0.3%"
          isPositive={false}
        />
      </div>
    </div>
  );
}
