"use client";

import React from "react";
import { ErrorBoundary } from "@/components/global/error-boundary";
import { SectionLoaderSkeleton } from "@/components/global/loading-state";
import dynamic from "next/dynamic";

const ArchitectureSection = dynamic(
  () =>
    import("@/components/narrative/03-architecture/architecture-section").then(
      (m) => m.ArchitectureSection
    ),
  { loading: () => <SectionLoaderSkeleton /> }
);
const PlatformSubsystems = dynamic(
  () =>
    import("@/components/narrative/03-architecture/platform-subsystems").then(
      (m) => m.PlatformSubsystems
    ),
  { loading: () => <SectionLoaderSkeleton /> }
);

export default function PlatformPage() {
  return (
    <ErrorBoundary>
      <div className="w-full flex flex-col pb-24">
        {/* Page Header */}
        <div className="pt-16 pb-12 px-6 max-w-4xl mx-auto w-full text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-xs font-medium text-emerald-400">
            Technical Deep Dive
          </div>
          <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl tracking-tight text-white leading-[1.1]">
            The NetSentry{" "}
            <span className="text-gradient-emerald">Platform</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Explore the seven-stage intelligence pipeline that powers
            sub-millisecond threat detection, classification, and response.
          </p>
        </div>

        <div className="network-divider max-w-xl mx-auto mb-12" />

        <ArchitectureSection />
        <PlatformSubsystems />
      </div>
    </ErrorBoundary>
  );
}
