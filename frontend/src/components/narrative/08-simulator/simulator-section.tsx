"use client";

import React from "react";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionTitle, BodyLarge } from "@/components/ui/typography";
import { SimulationControls } from "./simulation-controls";
import { AttackSimulationPanel } from "./attack-simulation-panel";
import { ThreatImpactPanel } from "./threat-impact-panel";
import { useSimulationStore } from "@/stores/simulation-store";
import { cn } from "@/utils/cn";

/**
 * Section 08: Adversarial Attack Simulation Engine (The "Wow" Section)
 * Users inject live DDoS, Port Scan, Botnet C2, and Brute Force attacks,
 * watching the entire application—topology, threat feed, SHAP studio, and charts—react.
 */
export function SimulatorSection() {
  const { activeType, intensity } = useSimulationStore();
  const isAttackActive = activeType !== "NONE";
  const isCriticalShake =
    isAttackActive && (intensity === "CRITICAL" || intensity === "HIGH");

  return (
    <SectionWrapper
      id="08-simulator"
      background="elevated"
      className="py-24 md:py-32"
    >
      <div
        className={cn(
          "transition-transform duration-100",
          isCriticalShake && "animate-subtle-shake"
        )}
      >
        {/* Section Header */}
        <div className="max-w-4xl space-y-4 mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-xs font-mono text-red-400">
            <span>08 / ATTACK SIMULATION ENGINE — LIVE ADVERSARIAL STRESS TESTING</span>
          </div>
          <SectionTitle>
            Simulate cyber warfare. Watch the enterprise architecture react in real-time.
          </SectionTitle>
          <BodyLarge>
            Test NetSentry AI against real CICIDS2017 attack vectors. Inject a
            volumetric SYN flood, systematic port scan, or Ares C2 beaconing. Every
            section on this page—from the 16-node topology canvas to the SHAP
            explainer and Prophet forecasting charts—dynamically synchronizes.
          </BodyLarge>
        </div>

        {/* Top Transport & Intensity Control Bar */}
        <div className="mb-8">
          <SimulationControls />
        </div>

        {/* 7-Card Attack Vector Trigger Grid */}
        <div className="mb-8">
          <AttackSimulationPanel />
        </div>

        {/* Live Threat Impact Telemetry & SOC Mitigation Banner */}
        <div>
          <ThreatImpactPanel />
        </div>
      </div>
    </SectionWrapper>
  );
}
