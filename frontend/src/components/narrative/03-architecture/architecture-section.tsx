"use client";

import React, { useState } from "react";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionTitle, BodyLarge } from "@/components/ui/typography";
import {
  ArchitectureDiagram,
  ARCHITECTURE_NODES,
} from "./architecture-diagram";
import { NodeDetailDrawer } from "./node-detail-drawer";

/**
 * Section 03: The Intelligence Pipeline (Interactive System Architecture)
 * Renders the 7-stage full-stack pipeline (Simulator -> FastAPI -> Preprocessing ->
 * ML Engine -> SHAP -> Forecast -> Dashboard) with interactive node inspection.
 */
export function ArchitectureSection() {
  const [selectedNodeId, setSelectedNodeId] = useState("XGBOOST_ML");

  const activeNode =
    ARCHITECTURE_NODES.find((n) => n.id === selectedNodeId) ||
    ARCHITECTURE_NODES[3]; // Default to XGBoost

  return (
    <SectionWrapper
      id="03-architecture"
      background="canvas"
      className="py-24 md:py-32"
    >
      {/* Section Header */}
      <div className="max-w-3xl space-y-4 mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-400/30 text-xs font-mono text-sky-400">
          <span>03 / THE INTELLIGENCE PIPELINE — FULL-STACK LOCAL AI</span>
        </div>
        <SectionTitle>
          Zero black-box ambiguity. 100% local-first data privacy.
        </SectionTitle>
        <BodyLarge>
          Explore the NetSentry AI architecture. Click any node to inspect its
          engine, latency budget, and data vector contract.
        </BodyLarge>
      </div>

      {/* Interactive Node Flow Diagram */}
      <div className="mb-10">
        <ArchitectureDiagram
          selectedNodeId={selectedNodeId}
          onSelectNode={setSelectedNodeId}
        />
      </div>

      {/* Selected Node Inspection Drawer */}
      <div>
        <NodeDetailDrawer node={activeNode} />
      </div>
    </SectionWrapper>
  );
}
