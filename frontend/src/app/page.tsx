"use client";

import React, { useState } from "react";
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
const ThreatIntelligenceSection = dynamic(
  () => import("@/components/narrative/04-threat-feed/threat-intelligence-section").then(m => m.ThreatIntelligenceSection),
  { loading: () => <SectionLoaderSkeleton /> }
);
const ShapSection = dynamic(
  () => import("@/components/narrative/05-shap/shap-section").then(m => m.ShapSection),
  { loading: () => <SectionLoaderSkeleton /> }
);
const ForecastingSection = dynamic(
  () => import("@/components/narrative/06-forecasting/forecasting-section").then(m => m.ForecastingSection),
  { loading: () => <SectionLoaderSkeleton /> }
);
const TopologySection = dynamic(
  () => import("@/components/narrative/07-topology/topology-section").then(m => m.TopologySection),
  { loading: () => <SectionLoaderSkeleton /> }
);
const SimulatorSection = dynamic(
  () => import("@/components/narrative/08-simulator/simulator-section").then(m => m.SimulatorSection),
  { loading: () => <SectionLoaderSkeleton /> }
);
const AnalyticsSection = dynamic(
  () => import("@/components/narrative/09-analytics/analytics-section").then(m => m.AnalyticsSection),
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
const Footer = dynamic(
  () => import("@/components/layout/footer").then(m => m.Footer),
  { ssr: true }
);

/**
 * NetSentry AI — Complete Keynote Documentary Page (Sections 01 to 11 + Footer)
 * Assembled Sections:
 * 1. HeroSection (Orbital Sentinel 3D Network & Staggered Typography)
 * 2. ProblemSection (Millions of Packets -> Normal -> Hidden Attacks -> Legacy IDS Crisis)
 * 3. ArchitectureSection (7-Stage Intelligence Pipeline: Simulator to SOC Dashboard)
 * 4. ThreatIntelligenceSection (Live SOC Threat Feed, KPI Strip, Attack Distribution, Timeline)
 * 5. ShapSection (Explainable AI Studio: SHAP Waterfall, Feature Attribution, NLP Synthesis)
 * 6. ForecastingSection (Prophet ARIMA Hybrid: 60-Period Future Ingress & 24x7 Heatmap)
 * 7. TopologySection (Interactive Enterprise Network Mesh: 16 Zones, Packet Beads, Node Inspector)
 * 8. SimulatorSection (Attack Simulation Engine: 7 Vector Profiles, Dynamic Surges, Screen Shake)
 * 9. AnalyticsSection (Model Performance Diagnostics: Confusion Matrix, ROC/PR Curves, Resource Monitor)
 * 10. ValueSection (Enterprise Outcome Story: 7-Step Workflow Pipeline & Workload Savings Grid)
 * 11. CtaSection (Calmed Cinematic Stage: Stabilized Enterprise Mesh, Demo Launch & Architecture Links)
 * + Footer (Enterprise 5-Column Navigation, Technology Stack, MIT License, System Uptime)
 */
export default function KeynotePage() {
  const [selectedShapProfileId, setSelectedShapProfileId] =
    useState<string>("ALRT-8902");

  const handleOpenShapStudio = (id: string) => {
    setSelectedShapProfileId(id);
    const shapElement = document.getElementById("05-shap");
    if (shapElement) {
      shapElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <ErrorBoundary>
      {/* Top Right Live Enterprise API Connection Status Badge */}
      <ApiHealthBadge />

      <div className="w-full flex flex-col space-y-12">
        {/* Section 01: Hero (Orbital Sentinel) */}
        <HeroSection />

        {/* Section 02: The SOC Crisis (Problem Storytelling Section) */}
        <ProblemSection />

        {/* Section 03: The Intelligence Pipeline (System Architecture Section) */}
        <ArchitectureSection />

        {/* Section 04: Live Threat Intelligence (Enterprise Security Operations Center) */}
        <ThreatIntelligenceSection onOpenShapStudio={handleOpenShapStudio} />

        {/* Section 05: Explainable AI Studio (Exact Causal SHAP Attribution) */}
        <ShapSection initialProfileId={selectedShapProfileId} />

        {/* Section 06: Predictive Traffic Forecasting (Prophet ARIMA Hybrid) */}
        <ForecastingSection />

        {/* Section 07: Interactive Network Topology (Visual Centerpiece) */}
        <TopologySection />

        {/* Section 08: Attack Simulation Engine (Live Adversarial Stress Testing) */}
        <SimulatorSection />

        {/* Section 09: Model Performance & AI Analytics (Inference Diagnostics) */}
        <AnalyticsSection />

        {/* Section 10: Enterprise Value (Outcomes over Features & Workflow Story) */}
        <ValueSection />

        {/* Section 11: Final CTA (The Premium Calmed Ending) */}
        <CtaSection />
      </div>

      {/* Enterprise Keynote Footer */}
      <Footer />
    </ErrorBoundary>
  );
}
