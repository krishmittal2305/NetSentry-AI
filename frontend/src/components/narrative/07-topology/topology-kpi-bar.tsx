"use client";

import React from "react";
import { Shield, Activity, Cpu, Radio, ShieldAlert } from "lucide-react";
import { MetricCard } from "@/components/ui/metric-card";
import { useSimulationStore } from "@/stores/simulation-store";

export interface TopologyKpiBarProps {
  activeNodeCount: number;
  totalNodeCount: number;
}

/**
 * Topology Network Health & Telemetry Strip displaying active enterprise systems,
 * mesh latency, bandwidth saturation, and real-time simulation status.
 */
export function TopologyKpiBar({
  activeNodeCount,
  totalNodeCount,
}: TopologyKpiBarProps) {
  const { activeType, tpsSurge, latencySpikeMs } = useSimulationStore();
  const isAttackActive = activeType !== "NONE";

  const baseTps = 14280 + tpsSurge;
  const baseLatency = Number((0.14 + latencySpikeMs).toFixed(2));
  const bandwidthSat = isAttackActive ? 68.4 : 34.2;

  return (
    <div className="space-y-4">
      {/* Top Banner Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-3.5 rounded-widget bg-slate-900/60 border border-slate-800 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <span className="flex h-2.5 w-2.5 relative">
            <span
              className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                isAttackActive ? "bg-red-400" : "bg-emerald-400"
              }`}
            />
            <span
              className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                isAttackActive ? "bg-red-500" : "bg-emerald-500"
              }`}
            />
          </span>

          <span
            className={`text-xs font-mono font-semibold ${
              isAttackActive ? "text-red-400" : "text-emerald-400"
            }`}
          >
            {isAttackActive
              ? `SIMULATION ACTIVE: ${activeType} INGRESS ASSAULT`
              : "ENTERPRISE MESH: ALL 16 ZONES ONLINE"}
          </span>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
          <span className="flex items-center gap-1.5">
            <Radio className="w-3.5 h-3.5 text-sky-400" />
            <span>60 FPS GRAPH CANVAS</span>
          </span>
          <span className="hidden md:inline-block text-sky-300">
            CICIDS2017 NETWORK TAXONOMY
          </span>
        </div>
      </div>

      {/* 4 KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          label="Active Topology Zones"
          value={activeNodeCount}
          unit={`/ ${totalNodeCount}`}
          changeValue="Nominal"
          isPositive={true}
          className="border-sky-400/30 shadow-glow-cyan"
        />

        <MetricCard
          label="Mesh Ingress Volume"
          value={baseTps}
          unit="TPS"
          changeValue={isAttackActive ? `+${tpsSurge} surge` : "Steady"}
          isPositive={!isAttackActive}
          className={
            isAttackActive ? "border-red-500/40 shadow-glow-threat" : ""
          }
        />

        <MetricCard
          label="Average Inter-Node Latency"
          value={baseLatency}
          unit="ms"
          decimals={2}
          changeValue={isAttackActive ? `+${latencySpikeMs} ms` : "0.02 ms"}
          isPositive={!isAttackActive}
        />

        <MetricCard
          label="Bandwidth Saturation"
          value={bandwidthSat}
          unit="%"
          decimals={1}
          changeValue="WAN/LAN"
          isPositive={!isAttackActive}
        />
      </div>
    </div>
  );
}
