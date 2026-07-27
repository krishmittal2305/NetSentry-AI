"use client";

import React from "react";
import { ErrorBoundary } from "@/components/global/error-boundary";
import { ApiHealthBadge } from "@/components/global/api-health-badge";
import { SectionLoaderSkeleton } from "@/components/global/loading-state";
import dynamic from "next/dynamic";

const ArchitectureSection = dynamic(
  () =>
    import("@/components/narrative/03-architecture/architecture-section").then(
      (m) => m.ArchitectureSection
    ),
  { loading: () => <SectionLoaderSkeleton /> }
);

export default function PlatformPage() {
  return (
    <ErrorBoundary>
      <ApiHealthBadge />
      <div className="w-full flex flex-col space-y-12 pb-24">
        {/* Header padding to account for fixed navbar */}
        <div className="pt-24 px-6 max-w-7xl mx-auto w-full text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-white mb-6">
            NetSentry <span className="text-sky-400">Platform</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Discover the underlying intelligence pipeline that powers our sub-millisecond intrusion detection system.
          </p>
        </div>
        
        <ArchitectureSection />
      </div>
    </ErrorBoundary>
  );
}
