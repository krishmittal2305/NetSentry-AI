"use client";

import React from "react";
import { ErrorBoundary } from "@/components/global/error-boundary";
import { ApiHealthBadge } from "@/components/global/api-health-badge";
import { HeroSection } from "@/components/narrative/01-hero/hero-section";
import { ProblemSection } from "@/components/narrative/02-problem/problem-section";
import dynamic from "next/dynamic";
import { SectionLoaderSkeleton } from "@/components/global/loading-state";

const ArchitectureSection = dynamic(
  () => import("@/components/narrative/03-architecture/architecture-section").then(m => m.ArchitectureSection),
  { loading: () => <SectionLoaderSkeleton /> }
);
const ValueSection = dynamic(
  () => import("@/components/narrative/10-value/value-section").then(m => m.ValueSection),
  { loading: () => <SectionLoaderSkeleton /> }
);
const CtaSection = dynamic(
  () => import("@/components/narrative/11-cta/cta-section").then(m => m.CtaSection),
  { loading: () => <SectionLoaderSkeleton /> }
);

/**
 * NetSentry AI — Home Page
 * Assembled Sections:
 * 1. HeroSection (Orbital Sentinel 3D Network)
 * 2. ProblemSection (The SOC Crisis)
 * 3. ArchitectureSection (High-level architecture preview)
 * 4. ValueSection (Enterprise Outcome Story)
 * 5. CtaSection (Final CTA)
 */
export default function HomePage() {

  return (
    <ErrorBoundary>
      {/* Top Right Live Enterprise API Connection Status Badge */}
      <ApiHealthBadge />

      <div className="w-full flex flex-col space-y-12">
        {/* Section 01: Hero (Orbital Sentinel) */}
        <HeroSection />

        {/* Section 02: The SOC Crisis (Problem Storytelling Section) */}
        <ProblemSection />

        {/* Section 03: The Intelligence Pipeline (High-Level Architecture) */}
        <ArchitectureSection />

        {/* Section 10: Enterprise Value (Outcomes over Features) */}
        <ValueSection />

        {/* Section 11: Final CTA */}
        <CtaSection />
      </div>
    </ErrorBoundary>
  );
}
