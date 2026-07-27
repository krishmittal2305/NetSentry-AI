"use client";

import React from "react";
import {
  Server,
  Activity,
  ShieldCheck,
  Zap,
  Network,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { CardTitle } from "@/components/ui/typography";
import { TOPOLOGY_NODES, type TopologyNodeData } from "@/mock/topology-mock";
import { useTopologyStore } from "@/stores/topology-store";
import { useSimulationStore } from "@/stores/simulation-store";

export interface NodeInspectorDrawerProps {
  nodeId: string;
}

/**
 * Interactive Topology Node Inspector displaying live telemetry, health %,
 * connected downstream/upstream systems, and XGBoost AI security insights.
 */
export function NodeInspectorDrawer({ nodeId }: NodeInspectorDrawerProps) {
  const { setSelectedNodeId } = useTopologyStore();
  const { activeType, affectedNodeIds, tpsSurge, latencySpikeMs } =
    useSimulationStore();

  const node =
    TOPOLOGY_NODES.find((n) => n.id === nodeId) || TOPOLOGY_NODES[0];

  const isAffected =
    activeType !== "NONE" && affectedNodeIds.includes(node.id);

  const effectiveTps = isAffected
    ? node.trafficTps + Math.round(tpsSurge * 0.45)
    : node.trafficTps;
  const effectiveLatency = isAffected
    ? Number((node.latencyMs + latencySpikeMs * 0.6).toFixed(2))
    : node.latencyMs;

  return (
    <GlassCard
      variant="default"
      borderStyle={isAffected ? "threat-red" : "cyan"}
      className="p-5 sm:p-6 space-y-5"
    >
      {/* Node Header & Category Tag */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-button flex items-center justify-center ${
              isAffected
                ? "bg-red-500/20 border border-red-500/50 text-red-400"
                : "bg-sky-500/10 border border-sky-500/30 text-sky-400"
            }`}
          >
            <Server className="w-5 h-5" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <CardTitle className="text-base sm:text-lg">
                {node.label}
              </CardTitle>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-slate-800 text-slate-300 border border-slate-700">
                {node.category}
              </span>
            </div>
            <div className="text-xs font-mono text-slate-400 mt-0.5">
              Node ID: <span className="text-white font-semibold">{node.id}</span>
            </div>
          </div>
        </div>

        {/* Live Attack Status Badge */}
        {isAffected && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/40 text-xs font-mono text-red-400 animate-pulse">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>UNDER ACTIVE {activeType} ASSAULT</span>
          </div>
        )}
      </div>

      {/* 4 Telemetry Counters Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3 rounded-button bg-slate-950/60 border border-slate-800">
          <div className="text-[10px] uppercase tracking-wider font-mono text-slate-400 flex items-center gap-1">
            <Activity className="w-3 h-3 text-sky-400" />
            <span>Traffic Load</span>
          </div>
          <div className="text-lg sm:text-xl font-display font-bold text-white mt-1">
            {effectiveTps.toLocaleString()}{" "}
            <span className="text-xs font-normal text-slate-400">TPS</span>
          </div>
        </div>

        <div className="p-3 rounded-button bg-slate-950/60 border border-slate-800">
          <div className="text-[10px] uppercase tracking-wider font-mono text-slate-400 flex items-center gap-1">
            <Zap className="w-3 h-3 text-emerald-400" />
            <span>Latency</span>
          </div>
          <div className="text-lg sm:text-xl font-display font-bold text-white mt-1">
            {effectiveLatency}{" "}
            <span className="text-xs font-normal text-slate-400">ms</span>
          </div>
        </div>

        <div className="p-3 rounded-button bg-slate-950/60 border border-slate-800">
          <div className="text-[10px] uppercase tracking-wider font-mono text-slate-400 flex items-center gap-1">
            <Network className="w-3 h-3 text-purple-400" />
            <span>Packets Processed</span>
          </div>
          <div className="text-lg sm:text-xl font-display font-bold text-white mt-1">
            {(node.packetCount / 1000).toFixed(0)}k{" "}
            <span className="text-xs font-normal text-slate-400">pkt</span>
          </div>
        </div>

        <div className="p-3 rounded-button bg-slate-950/60 border border-slate-800">
          <div className="text-[10px] uppercase tracking-wider font-mono text-slate-400 flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-sky-400" />
            <span>Health State</span>
          </div>
          <div
            className={`text-lg sm:text-xl font-display font-bold mt-1 ${
              isAffected ? "text-red-400" : "text-emerald-400"
            }`}
          >
            {isAffected ? `${(node.healthPct - 12.4).toFixed(1)}%` : `${node.healthPct}%`}
          </div>
        </div>
      </div>

      {/* Connected Systems Grid */}
      <div className="space-y-2">
        <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
          Connected Upstream / Downstream Nodes (Click to Inspect)
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {node.connections.map((connId) => {
            const connNode =
              TOPOLOGY_NODES.find((n) => n.id === connId) || null;
            if (!connNode) return null;

            return (
              <button
                key={connId}
                type="button"
                onClick={() => setSelectedNodeId(connId)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-button bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono text-slate-200 transition-all hover:border-sky-400 cursor-pointer"
              >
                <span>{connNode.label}</span>
                <ArrowRight className="w-3 h-3 text-sky-400" />
              </button>
            );
          })}
        </div>
      </div>

      {/* XGBoost AI Insights & Last Activity */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
        <div className="p-3.5 rounded-button bg-slate-950/80 border border-slate-800 text-xs font-mono">
          <div className="text-sky-400 font-bold uppercase tracking-wider mb-1">
            LAST TELEMETRY SIGNATURE
          </div>
          <div className="text-slate-300 leading-relaxed">
            {node.lastActivity}
          </div>
        </div>

        <div className="p-3.5 rounded-button bg-purple-500/5 border border-purple-500/30 text-xs font-mono">
          <div className="text-purple-400 font-bold uppercase tracking-wider mb-1">
            XGBOOST SECURITY INSIGHT
          </div>
          <div className="text-slate-200 leading-relaxed">
            {node.aiInsights}
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
