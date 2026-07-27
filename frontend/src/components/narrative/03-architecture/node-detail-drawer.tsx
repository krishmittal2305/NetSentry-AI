"use client";

import React from "react";
import { CheckCircle2, ArrowDownRight, ArrowUpRight, Cpu } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { CardTitle, BodyDefault } from "@/components/ui/typography";
import { type ArchitectureNode } from "@/types";

export interface NodeDetailDrawerProps {
  node: ArchitectureNode;
}

/**
 * Expandable Glass Inspection Drawer revealing the Purpose, Technology,
 * Responsibilities, and Input/Output Data Flow of the selected architecture node.
 */
export function NodeDetailDrawer({ node }: NodeDetailDrawerProps) {
  return (
    <GlassCard
      variant="elevated"
      borderStyle="cyan"
      className="p-6 md:p-8 transition-all duration-300"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-sky-400 uppercase tracking-widest">
            <Cpu className="w-4 h-4" />
            <span>MODULE INSPECTION — {node.category}</span>
          </div>
          <CardTitle className="text-2xl sm:text-3xl mt-1">
            {node.label}: <span className="text-slate-300">{node.subtitle}</span>
          </CardTitle>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3 py-1 rounded-full bg-slate-950 border border-sky-400/30 text-xs font-mono text-sky-300">
            ENGINE: {node.technology}
          </div>
          <div className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-xs font-mono text-emerald-400">
            LATENCY ~{node.latencyMs} MS
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
        {/* Left Column: Purpose & Core Responsibilities (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div>
            <div className="text-xs uppercase tracking-wider font-mono text-slate-400 mb-1">
              ARCHITECTURAL PURPOSE
            </div>
            <BodyDefault className="text-slate-200">
              {node.purpose}
            </BodyDefault>
          </div>

          <div>
            <div className="text-xs uppercase tracking-wider font-mono text-slate-400 mb-2.5">
              CORE RESPONSIBILITIES
            </div>
            <ul className="space-y-2">
              {node.responsibilities.map((resp, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-sm font-body text-slate-300"
                >
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <span>{resp}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column: Ingress / Egress Data Vectors (5 Cols) */}
        <div className="lg:col-span-5 space-y-4 bg-slate-950/60 p-5 rounded-widget border border-slate-800/80">
          <div className="text-xs uppercase tracking-wider font-mono text-slate-400">
            DATA FLOW VECTOR CONTRACT
          </div>

          <div className="space-y-3 font-mono text-xs">
            <div className="p-3 rounded-button bg-slate-900/60 border border-slate-800 flex items-start gap-2">
              <ArrowDownRight className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <div className="text-[10px] uppercase text-slate-400">
                  INPUT VECTOR (INGRESS)
                </div>
                <div className="text-slate-200 font-semibold mt-0.5">
                  {node.dataFlowIn}
                </div>
              </div>
            </div>

            <div className="p-3 rounded-button bg-slate-900/60 border border-slate-800 flex items-start gap-2">
              <ArrowUpRight className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
              <div>
                <div className="text-[10px] uppercase text-slate-400">
                  OUTPUT VECTOR (EGRESS)
                </div>
                <div className="text-sky-300 font-semibold mt-0.5">
                  {node.dataFlowOut}
                </div>
              </div>
            </div>
          </div>

          <div className="text-[11px] font-mono text-slate-500 pt-1">
            * Fully compatible with local Parquet / Joblib NetSentry AI pipeline.
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
