"use client";

import React, { useState } from "react";
import { ErrorBoundary } from "@/components/global/error-boundary";
import { ApiHealthBadge } from "@/components/global/api-health-badge";
import { SectionLoaderSkeleton } from "@/components/global/loading-state";
import dynamic from "next/dynamic";

const ThreatIntelligenceSection = dynamic(
  () =>
    import("@/components/narrative/04-threat-feed/threat-intelligence-section").then(
      (m) => m.ThreatIntelligenceSection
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
const SimulatorSection = dynamic(
  () =>
    import("@/components/narrative/08-simulator/simulator-section").then(
      (m) => m.SimulatorSection
    ),
  { loading: () => <SectionLoaderSkeleton /> }
);

export default function SocDemoPage() {
  const [selectedShapProfileId, setSelectedShapProfileId] = useState<string>("ALRT-8902");

  const handleOpenShapStudio = (id: string) => {
    // If they click 'View SHAP', we navigate to analytics page
    window.location.href = `/analytics?profileId=${id}`;
  };

  return (
    <ErrorBoundary>
      <ApiHealthBadge />
      <div className="w-full flex flex-col space-y-12 pb-24">
        {/* Header padding to account for fixed navbar */}
        <div className="pt-24 px-6 max-w-7xl mx-auto w-full text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-white mb-6">
            SOC <span className="text-red-400">Control Center</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Interact with the live threat feed, visualize network topology, and stress test the system by simulating cyber attacks.
          </p>
        </div>

        <ThreatIntelligenceSection onOpenShapStudio={handleOpenShapStudio} />
        <TopologySection />
        <SimulatorSection />
      </div>
    </ErrorBoundary>
  );
}
