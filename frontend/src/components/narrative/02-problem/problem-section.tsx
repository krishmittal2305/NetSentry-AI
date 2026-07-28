"use client";

import React, { useState } from "react";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { DataFloodEngine } from "./data-flood-engine";
import { AlertFatigueOverlay } from "./alert-fatigue-overlay";

/**
 * The Problem — Viscerally demonstrates why traditional IDS fails
 * against volumetric multi-vector floods.
 */
export function ProblemSection() {
  const [stageIndex, setStageIndex] = useState(0);

  return (
    <SectionWrapper
      id="problem"
      background="elevated"
      className="py-24 md:py-32"
    >
      {/* Section Headline */}
      <div className="max-w-3xl space-y-5 mb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/25 text-xs font-medium text-red-400">
          The Problem
        </div>
        <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white leading-tight">
          Traditional IDS generates noise.
          <br />
          <span className="text-slate-400">SOC analysts drown in alerts.</span>
        </h2>
        <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-2xl">
          Without autonomous ML triage, millions of flows per second overwhelm
          security teams. Experience what happens when a network goes from calm
          to chaos.
        </p>
      </div>

      {/* Interactive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7">
          <DataFloodEngine stageIndex={stageIndex} />
        </div>
        <div className="lg:col-span-5">
          <AlertFatigueOverlay
            stageIndex={stageIndex}
            onSelectStage={setStageIndex}
          />
        </div>
      </div>
    </SectionWrapper>
  );
}
