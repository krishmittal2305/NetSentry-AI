"use client";

import React from "react";
import {
  ShieldCheck,
  Play,
  Layers,
  Github,
  BookOpen,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionTitle, BodyLarge } from "@/components/ui/typography";
import { CtaCinematicStage } from "./cta-cinematic-stage";
import { useSimulationStore } from "@/stores/simulation-store";

/**
 * Section 11: Final CTA (The Premium Calmed Ending)
 * Dark cinematic scene where network stabilizes, threat indicators vanish,
 * nodes become emerald healthy, and ambient cyan/emerald lighting settles.
 */
export function CtaSection() {
  const { resetSimulation } = useSimulationStore();

  const handleLaunchDemo = () => {
    resetSimulation();
    const el = document.getElementById("08-simulator");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleViewArchitecture = () => {
    const el = document.getElementById("03-architecture");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <SectionWrapper
      id="11-cta"
      background="canvas"
      className="relative py-28 md:py-36 overflow-hidden border-t border-slate-900"
    >
      {/* Calmed 60 FPS Canvas Background Stage */}
      <CtaCinematicStage />

      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
        {/* Stabilized Mesh Status Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/40 text-xs font-mono text-emerald-400 font-bold shadow-glow-cyan animate-pulse">
          <CheckCircle2 className="w-4 h-4" />
          <span>ENTERPRISE MESH STABILIZED • ALL THREAT VECTORS CONTAINED</span>
        </div>

        {/* Cinematic Headline */}
        <div className="space-y-4">
          <SectionTitle className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight">
            From Detection to Prediction.
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-sky-400 to-purple-400">
              Built for the Modern SOC.
            </span>
          </SectionTitle>
          <BodyLarge className="max-w-2xl mx-auto text-slate-300 leading-relaxed">
            Eliminate alert fatigue. Equip your security operations center with
            local-first XGBoost DPI classification, exact SHAP causal
            narratives, and Prophet-ARIMA capacity forecasting.
          </BodyLarge>
        </div>

        {/* 4 Interactive Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <button
            type="button"
            onClick={handleLaunchDemo}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-button bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono font-bold text-xs uppercase tracking-wider transition-all shadow-glow-cyan hover:scale-105 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-slate-950" />
            <span>LAUNCH LIVE DEMO</span>
          </button>

          <button
            type="button"
            onClick={handleViewArchitecture}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-button bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-sky-400 text-slate-200 font-mono font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
          >
            <Layers className="w-4 h-4 text-sky-400" />
            <span>VIEW ARCHITECTURE</span>
          </button>

          <a
            href="https://github.com/krishmittal2305/NetSentry-AI"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-button bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white font-mono text-xs uppercase tracking-wider transition-all"
          >
            <Github className="w-4 h-4" />
            <span>GITHUB REPOSITORY</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" />
          </a>

          <a
            href="https://github.com/krishmittal2305/NetSentry-AI#readme"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-button bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white font-mono text-xs uppercase tracking-wider transition-all"
          >
            <BookOpen className="w-4 h-4 text-purple-400" />
            <span>DOCUMENTATION</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" />
          </a>
        </div>

        {/* Enterprise Credibility Footer note */}
        <div className="pt-6 text-xs font-mono text-slate-400 flex flex-wrap items-center justify-center gap-6">
          <span>✓ CICIDS2017 NETWORK BENCHMARK</span>
          <span>✓ LOCAL-FIRST EBPF INGESTION</span>
          <span>✓ ZERO BLACK-BOX AMBIGUITY</span>
        </div>
      </div>
    </SectionWrapper>
  );
}
