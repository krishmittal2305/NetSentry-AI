"use client";

import React from "react";
import { Shield, Radio } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";

/**
 * Full-screen cinematic SOC Mesh Initializing Screen.
 */
export function GlobalLoadingScreen() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-canvas text-center p-6 space-y-6">
      <div className="relative">
        <div className="w-20 h-20 rounded-full border-2 border-sky-500/30 border-t-sky-400 animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <Shield className="w-8 h-8 text-sky-400 animate-pulse" />
        </div>
      </div>

      <div className="space-y-2">
        <div className="text-sm sm:text-base font-mono font-bold tracking-widest text-sky-400 uppercase">
          INITIALIZING NETSENTRY AI ENTERPRISE MESH
        </div>
        <div className="text-xs font-mono text-slate-400">
          Loading CICIDS2017 taxonomy • Connecting 16 Topology Zones • XGBoost
          Core v2.4
        </div>
      </div>
    </div>
  );
}

/**
 * Reusable Skeleton loader for MetricCard components.
 */
export function MetricCardSkeleton() {
  return (
    <GlassCard variant="default" className="p-5 space-y-3 animate-pulse">
      <div className="h-3 w-28 bg-slate-800 rounded-sm" />
      <div className="h-8 w-24 bg-slate-800 rounded-sm" />
      <div className="h-3 w-36 bg-slate-800 rounded-sm" />
    </GlassCard>
  );
}

/**
 * Reusable Skeleton loader for interactive Plotly/D3 Chart widgets.
 */
export function ChartSkeleton() {
  return (
    <GlassCard variant="default" className="p-6 space-y-4 animate-pulse">
      <div className="flex justify-between items-center pb-4 border-b border-slate-800">
        <div className="space-y-2">
          <div className="h-4 w-48 bg-slate-800 rounded-sm" />
          <div className="h-3 w-64 bg-slate-800 rounded-sm" />
        </div>
        <div className="h-6 w-20 bg-slate-800 rounded-full" />
      </div>
      <div className="h-[280px] w-full bg-slate-900/60 rounded-button flex items-center justify-center">
        <Radio className="w-8 h-8 text-slate-700 animate-spin" />
      </div>
    </GlassCard>
  );
}

/**
 * Reusable Skeleton loader for full Sections during next/dynamic chunk fetching.
 */
export function SectionLoaderSkeleton() {
  return (
    <div className="w-full py-24 md:py-32 flex flex-col items-center justify-center">
      <div className="flex items-center gap-3 animate-pulse text-sky-500/50">
        <div className="w-6 h-6 rounded-full border-2 border-sky-500/30 border-t-sky-400 animate-spin" />
        <span className="text-xs font-mono tracking-widest uppercase">
          Fetching Application Chunk...
        </span>
      </div>
    </div>
  );
}
