"use client";

import React from "react";
import { ErrorBoundary } from "@/components/global/error-boundary";
import { HeroSection } from "@/components/narrative/01-hero/hero-section";
import { ProblemSection } from "@/components/narrative/02-problem/problem-section";
import dynamic from "next/dynamic";
import { SectionLoaderSkeleton } from "@/components/global/loading-state";

const ArchitecturePreviewSection = dynamic(
  () => import("@/components/narrative/03-architecture/architecture-preview-section").then(m => m.ArchitecturePreviewSection),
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
 * Clean, confident introduction that generates curiosity and drives to sub-pages.
 */
export default function HomePage() {
  return (
    <ErrorBoundary>
      <div className="w-full flex flex-col">
        <HeroSection />

        {/* Network scan divider */}
        <div className="network-divider max-w-3xl mx-auto" />

        <ProblemSection />

        <div className="network-divider max-w-3xl mx-auto" />

        <ArchitecturePreviewSection />

        <div className="network-divider max-w-3xl mx-auto" />

        <ValueSection />

        <CtaSection />
      </div>
    </ErrorBoundary>
  );
}
