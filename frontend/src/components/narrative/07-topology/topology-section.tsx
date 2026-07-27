"use client";

import React from "react";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionTitle, BodyLarge } from "@/components/ui/typography";
import { TopologyKpiBar } from "./topology-kpi-bar";
import { TopologyCanvas } from "./topology-canvas";
import { NodeInspectorDrawer } from "./node-inspector-drawer";
import { useTopologyStore } from "@/stores/topology-store";
import { TOPOLOGY_NODES } from "@/mock/topology-mock";

/**
 * Section 07: Interactive Enterprise Network Topology (Visual Centerpiece)
 * Interactive 16-node network graph rendering live data conduits, color-coded
 * packet streams, bandwidth saturation, and clickable node inspection.
 */
export function TopologySection() {
  const { selectedNodeId } = useTopologyStore();

  return (
    <SectionWrapper
      id="07-topology"
      background="canvas"
      className="py-24 md:py-32"
    >
      {/* Section Header */}
      <div className="max-w-4xl space-y-4 mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-xs font-mono text-sky-400">
          <span>07 / ENTERPRISE NETWORK TOPOLOGY — INTERACTIVE MESH VISUALIZATION</span>
        </div>
        <SectionTitle>
          The enterprise nervous system. 16 critical zones under continuous AI watch.
        </SectionTitle>
        <BodyLarge>
          Explore the live architecture of a modern enterprise security posture.
          Packets flow continuously across edge gateways, Suricata IDS sensors,
          HAProxy load balancers, and PostgreSQL replicas. Click any node to inspect
          real-time telemetry and XGBoost inference signatures.
        </BodyLarge>
      </div>

      {/* Network Health & Telemetry Strip */}
      <div className="mb-6">
        <TopologyKpiBar
          activeNodeCount={TOPOLOGY_NODES.length}
          totalNodeCount={TOPOLOGY_NODES.length}
        />
      </div>

      {/* Main 60 FPS Interactive Topology Canvas */}
      <div className="mb-6">
        <TopologyCanvas />
      </div>

      {/* Clicked Node Inspection Drawer */}
      <div>
        <NodeInspectorDrawer nodeId={selectedNodeId} />
      </div>
    </SectionWrapper>
  );
}
