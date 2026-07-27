"use client";

import React from "react";
import { Cpu, Server, Clock, Zap, CheckCircle2 } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { CardTitle } from "@/components/ui/typography";
import {
  type ModelPerformanceMetrics,
  MODEL_PERFORMANCE_DATA,
} from "@/mock/analytics-mock";

export interface ResourceMonitorProps {
  metrics: ModelPerformanceMetrics;
}

/**
 * Enterprise AI Hardware Resource & Execution Benchmark Monitor displaying
 * CPU/Memory consumption and a side-by-side XGBoost vs LightGBM comparison table.
 */
export function ResourceMonitor({ metrics }: ResourceMonitorProps) {
  const xg = MODEL_PERFORMANCE_DATA.XGBOOST;
  const lgb = MODEL_PERFORMANCE_DATA.LIGHTGBM;

  return (
    <div className="space-y-6">
      {/* 4 Hardware Performance Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassCard variant="default" className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-button bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
              INFERENCE CPU USAGE
            </div>
            <div className="text-xl font-display font-bold text-white">
              {metrics.cpuUsagePct}%
            </div>
            <div className="text-[10px] font-mono text-emerald-400">
              12 AVX-512 VECTOR CORES
            </div>
          </div>
        </GlassCard>

        <GlassCard variant="default" className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-button bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0">
            <Server className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
              MODEL MEMORY FOOTPRINT
            </div>
            <div className="text-xl font-display font-bold text-white">
              {metrics.memoryUsageMb} MB
            </div>
            <div className="text-[10px] font-mono text-sky-400">
              IN-MEMORY SHARED TREE
            </div>
          </div>
        </GlassCard>

        <GlassCard variant="default" className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-button bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
              PREDICTION THROUGHPUT
            </div>
            <div className="text-xl font-display font-bold text-white">
              {metrics.predictionThroughputTps.toLocaleString()} TPS
            </div>
            <div className="text-[10px] font-mono text-emerald-400">
              SUB-MILLISECOND INGRESS
            </div>
          </div>
        </GlassCard>

        <GlassCard variant="default" className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-button bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
              MODEL TRAINING TIME
            </div>
            <div className="text-xl font-display font-bold text-white">
              {metrics.trainingTimeMinutes}m
            </div>
            <div className="text-[10px] font-mono text-amber-400">
              1,000,000 TRAINING FLOWS
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Side-by-Side Model Comparison Table */}
      <GlassCard variant="default" borderStyle="specular" className="p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800">
          <div>
            <CardTitle className="text-base sm:text-lg">
              Enterprise Model Benchmark Matrix: XGBoost vs. LightGBM
            </CardTitle>
            <div className="text-xs font-mono text-slate-400 mt-0.5">
              Comparative benchmark across CICIDS2017 multi-class network telemetry
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-sky-400 font-bold">
            <CheckCircle2 className="w-4 h-4" />
            <span>XGBOOST V2.4 PROVEN SUPERIOR</span>
          </div>
        </div>

        <div className="overflow-x-auto pt-4">
          <table className="w-full text-left font-mono text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 text-[11px] uppercase tracking-wider">
                <th className="py-2.5 pr-4">Evaluation Metric</th>
                <th className="py-2.5 px-4 text-sky-400">XGBoost v2.4 (Production)</th>
                <th className="py-2.5 px-4 text-slate-300">LightGBM v3.3 (Baseline)</th>
                <th className="py-2.5 pl-4 text-emerald-400">Production Advantage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-200">
              <tr>
                <td className="py-3 pr-4 font-bold text-slate-300">Macro-F1 Score</td>
                <td className="py-3 px-4 font-bold text-sky-400">{xg.macroF1Pct}%</td>
                <td className="py-3 px-4 text-slate-400">{lgb.macroF1Pct}%</td>
                <td className="py-3 pl-4 text-emerald-400">+1.6% Higher Precision</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-bold text-slate-300">Classification Accuracy</td>
                <td className="py-3 px-4 font-bold text-sky-400">{xg.accuracyPct}%</td>
                <td className="py-3 px-4 text-slate-400">{lgb.accuracyPct}%</td>
                <td className="py-3 pl-4 text-emerald-400">+1.5% Accuracy Delta</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-bold text-slate-300">Inference Latency</td>
                <td className="py-3 px-4 font-bold text-sky-400">{xg.inferenceLatencyMs} ms</td>
                <td className="py-3 px-4 text-slate-400">{lgb.inferenceLatencyMs} ms</td>
                <td className="py-3 pl-4 text-emerald-400">2.8x Faster Inference</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-bold text-slate-300">Prediction Throughput</td>
                <td className="py-3 px-4 font-bold text-sky-400">{xg.predictionThroughputTps.toLocaleString()} TPS</td>
                <td className="py-3 px-4 text-slate-400">{lgb.predictionThroughputTps.toLocaleString()} TPS</td>
                <td className="py-3 pl-4 text-emerald-400">+45.7% Higher Throughput</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-bold text-slate-300">Memory Footprint</td>
                <td className="py-3 px-4 font-bold text-sky-400">{xg.memoryUsageMb} MB</td>
                <td className="py-3 px-4 text-slate-400">{lgb.memoryUsageMb} MB</td>
                <td className="py-3 pl-4 text-emerald-400">-39.4% Memory Overhead</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-bold text-slate-300">False Positives (1M flows)</td>
                <td className="py-3 px-4 font-bold text-sky-400">{xg.falsePositivesCount} alarms</td>
                <td className="py-3 px-4 text-slate-400">{lgb.falsePositivesCount} alarms</td>
                <td className="py-3 pl-4 text-emerald-400">85.7% Fewer False Alarms</td>
              </tr>
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}
