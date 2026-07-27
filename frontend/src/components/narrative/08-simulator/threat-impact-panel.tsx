"use client";

import React from "react";
import {
  AlertTriangle,
  ShieldAlert,
  Activity,
  Zap,
  Radio,
  CheckCircle2,
} from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { CardTitle } from "@/components/ui/typography";
import {
  SIMULATION_PROFILES,
} from "@/mock/simulator-mock";
import { useSimulationStore } from "@/stores/simulation-store";

/**
 * Real-time Threat Impact HUD displaying live mesh telemetry surges,
 * anomaly score boosts, affected node badges, and automated SOC mitigation advice.
 */
export function ThreatImpactPanel() {
  const { activeType, tpsSurge, latencySpikeMs, anomalyBoost, affectedNodeIds } =
    useSimulationStore();

  const isAttackActive = activeType !== "NONE";
  const profile = SIMULATION_PROFILES[activeType];

  if (!isAttackActive) {
    return (
      <GlassCard
        variant="default"
        borderStyle="specular"
        className="p-6 flex flex-col sm:flex-row items-center justify-between gap-4"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <CardTitle className="text-base text-emerald-400">
              SYSTEM NORMAL — ZERO INJECTED ATTACKS
            </CardTitle>
            <div className="text-xs font-mono text-slate-400 mt-0.5">
              Select an adversarial simulation profile above to test enterprise
              mesh resilience.
            </div>
          </div>
        </div>

        <div className="text-xs font-mono text-slate-500">
          BASELINE INGRESS: 14,280 TPS | LATENCY: 0.14 MS
        </div>
      </GlassCard>
    );
  }

  return (
    <GlassCard
      variant="default"
      borderStyle="threat-red"
      className="p-6 space-y-5 shadow-glow-threat"
    >
      {/* Top Alert Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-red-500/30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-red-500/20 border border-red-500/60 flex items-center justify-center text-red-400 animate-pulse">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <CardTitle className="text-base sm:text-lg text-red-400">
                {profile.alertBannerTitle}
              </CardTitle>
            </div>
            <div className="text-xs font-mono text-slate-300 mt-0.5">
              XGBoost Inference Score: <span className="text-red-300 font-bold">99.7% Threat Confidence</span>
            </div>
          </div>
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-950/80 border border-red-500 text-xs font-mono text-red-300 font-bold">
          <span>{profile.familyLabel} IMPACT ALERT</span>
        </div>
      </div>

      {/* 3 Impact Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-button bg-slate-950/80 border border-red-500/40">
          <div className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-red-400" />
            <span>INGRESS TPS SURGE</span>
          </div>
          <div className="text-2xl font-display font-bold text-red-400 mt-1">
            +{tpsSurge.toLocaleString()} <span className="text-xs font-mono text-slate-400 font-normal">TPS</span>
          </div>
        </div>

        <div className="p-4 rounded-button bg-slate-950/80 border border-amber-500/40">
          <div className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>LATENCY DEGRADATION</span>
          </div>
          <div className="text-2xl font-display font-bold text-amber-400 mt-1">
            +{latencySpikeMs} <span className="text-xs font-mono text-slate-400 font-normal">ms</span>
          </div>
        </div>

        <div className="p-4 rounded-button bg-slate-950/80 border border-purple-500/40">
          <div className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
            <Radio className="w-3.5 h-3.5 text-purple-400" />
            <span>XGBOOST ANOMALY RATIO</span>
          </div>
          <div className="text-2xl font-display font-bold text-purple-400 mt-1">
            {anomalyBoost} / 1.00 <span className="text-xs font-mono text-slate-400 font-normal">SCORE</span>
          </div>
        </div>
      </div>

      {/* Affected Topology Nodes List */}
      <div className="space-y-2">
        <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
          AFFECTED TOPOLOGY ZONES ({affectedNodeIds.length} SYSTEMS DEGRADED)
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {affectedNodeIds.map((nodeId) => (
            <span
              key={nodeId}
              className="px-2.5 py-1 rounded-sm bg-red-500/15 border border-red-500/40 text-xs font-mono text-red-300 font-semibold"
            >
              {nodeId}
            </span>
          ))}
        </div>
      </div>

      {/* Recommended SOC Action Banner */}
      <div className="p-4 rounded-button bg-sky-950/30 border border-sky-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-mono text-slate-200">
          <ShieldAlert className="w-4 h-4 text-sky-400 shrink-0" />
          <span>
            <strong className="text-sky-300">RECOMMENDED SOC RESPONSE:</strong>{" "}
            {profile.recommendedAction}
          </span>
        </div>

        <button
          type="button"
          className="px-3.5 py-1.5 rounded-sm bg-sky-500 hover:bg-sky-400 text-slate-950 font-mono font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shrink-0"
        >
          DEPLOY AUTO-MITIGATION
        </button>
      </div>
    </GlassCard>
  );
}
