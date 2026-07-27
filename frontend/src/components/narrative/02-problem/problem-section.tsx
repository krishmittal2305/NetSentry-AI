"use client";

import React, { useState } from "react";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionTitle, BodyLarge } from "@/components/ui/typography";
import { DataFloodEngine } from "./data-flood-engine";
import { AlertFatigueOverlay } from "./alert-fatigue-overlay";

/**
 * Section 02: The SOC Crisis (Problem Storytelling Section)
 * Viscerally demonstrates why traditional signature IDS and human triage fail
 * against volumetric multi-vector floods ("Millions of packets -> SOC overwhelmed").
 */
export function ProblemSection() {
  const [stageIndex, setStageIndex] = useState(0);

  return (
    <SectionWrapper
      id="02-problem"
      background="elevated"
      className="py-24 md:py-32"
    >
      {/* Section Headline */}
      <div className="max-w-3xl space-y-4 mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-xs font-mono text-red-400">
          <span>02 / THE SOC CRISIS — VOLUMETRIC INGRESS FLOOD</span>
        </div>
        <SectionTitle>
          Millions of flows per second. Traditional IDS sees noise. Humans see
          nothing.
        </SectionTitle>
        <BodyLarge>
          Experience the lifecycle of a cyber attack. Without autonomous local ML
          triage, enterprise networks descend from normal traffic into visual and
          cognitive chaos.
        </BodyLarge>
      </div>

      {/* Narrative Storytelling Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Interactive Particle Flood Canvas (7 Cols) */}
        <div className="lg:col-span-7">
          <DataFloodEngine stageIndex={stageIndex} />
        </div>

        {/* Right Column: Alert Fatigue Overlay & Stage Selectors (5 Cols) */}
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
