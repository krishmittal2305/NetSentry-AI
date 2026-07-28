"use client";

import React from "react";
import { ErrorBoundary } from "@/components/global/error-boundary";
import { ApiHealthBadge } from "@/components/global/api-health-badge";
import { SectionLoaderSkeleton } from "@/components/global/loading-state";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";

const SimulatorSection = dynamic(
  () =>
    import("@/components/narrative/08-simulator/simulator-section").then(
      (m) => m.SimulatorSection
    ),
  { loading: () => <SectionLoaderSkeleton /> }
);
const TopologySection = dynamic(
  () =>
    import("@/components/narrative/07-topology/topology-section").then(
      (m) => m.TopologySection
    ),
  { loading: () => <SectionLoaderSkeleton /> }
);
const ThreatIntelligenceSection = dynamic(
  () =>
    import("@/components/narrative/04-threat-feed/threat-intelligence-section").then(
      (m) => m.ThreatIntelligenceSection
    ),
  { loading: () => <SectionLoaderSkeleton /> }
);

export default function SocDemoPage() {
  const router = useRouter();

  const handleOpenShapStudio = (id: string) => {
    router.push(`/analytics?profileId=${id}`);
  };

  return (
    <ErrorBoundary>
      <ApiHealthBadge />
      <div className="w-full flex flex-col pb-24">
        {/* Page Header */}
        <div className="pt-16 pb-12 px-6 max-w-4xl mx-auto w-full text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/25 text-xs font-medium text-red-400">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red-500" />
            </span>
            Live Interactive Demo
          </div>
          <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl tracking-tight text-white leading-[1.1]">
            SOC <span className="bg-clip-text text-transparent bg-gradient-to-r from-red-400 to-orange-400">Control Center</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Simulate attacks, visualize network topology, and watch the AI
            classify threats in real-time.
          </p>
        </div>

        <div className="network-divider max-w-xl mx-auto mb-12" />

        <div className="space-y-16">
          <SimulatorSection />
          <TopologySection />
          <ThreatIntelligenceSection onOpenShapStudio={handleOpenShapStudio} />
        </div>
      </div>
    </ErrorBoundary>
  );
}
