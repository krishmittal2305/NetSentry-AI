"use client";

import React, { useState } from "react";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionTitle, BodyLarge } from "@/components/ui/typography";
import { PredictionSummaryCard } from "./prediction-summary-card";
import { ShapWaterfall } from "./shap-waterfall";
import { FeatureImportanceBars } from "./feature-importance-bars";
import { NaturalLanguagePanel } from "./natural-language-panel";
import { SHAP_EXPLANATION_PROFILES } from "@/mock/shap-mock";

export interface ShapSectionProps {
  initialProfileId?: string;
}

/**
 * Section 05: Explainable AI Studio (SHAP TreeExplainer)
 * Eliminates black-box ambiguity by proving why XGBoost flagged any flow,
 * rendering waterfall attribution charts, ranked features, and automated NLP synthesis.
 */
export function ShapSection({ initialProfileId = "ALRT-8902" }: ShapSectionProps) {
  const [selectedProfileId, setSelectedProfileId] = useState<string>(initialProfileId);
  const [selectedFeatureId, setSelectedFeatureId] = useState<string | null>(null);

  const activeProfile =
    SHAP_EXPLANATION_PROFILES[selectedProfileId] ||
    SHAP_EXPLANATION_PROFILES["ALRT-8902"];

  return (
    <SectionWrapper
      id="05-shap"
      background="canvas"
      className="py-24 md:py-32"
    >
      {/* Section Header */}
      <div className="max-w-4xl space-y-4 mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-xs font-mono text-purple-400">
          <span>05 / EXPLAINABLE AI STUDIO — EXACT CAUSAL SHAP ATTRIBUTION</span>
        </div>
        <SectionTitle>
          Never trust a black box. Proving why XGBoost flagged every packet.
        </SectionTitle>
        <BodyLarge>
          Traditional AI models give an alarm without attribution. NetSentry AI
          integrates SHAP TreeExplainer to compute exact game-theoretic Shapley
          values in polynomial time, showing which network features drove the decision.
        </BodyLarge>
      </div>

      {/* Top Card: Confidence Ring, Probability Gauge, and Threat Tabs */}
      <div className="mb-8">
        <PredictionSummaryCard
          profile={activeProfile}
          selectedId={selectedProfileId}
          onSelectProfile={setSelectedProfileId}
        />
      </div>

      {/* Main Grid: Waterfall Chart (6 Cols) vs. Ranked Importance Bars (6 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-8">
        <div className="lg:col-span-6">
          <ShapWaterfall profile={activeProfile} />
        </div>
        <div className="lg:col-span-6">
          <FeatureImportanceBars
            features={activeProfile.features}
            selectedFeatureId={selectedFeatureId}
            onSelectFeature={setSelectedFeatureId}
          />
        </div>
      </div>

      {/* Bottom Panel: Typewriter NLP Explanation & Decision Flow Path */}
      <div>
        <NaturalLanguagePanel
          profile={activeProfile}
          selectedFeatureId={selectedFeatureId}
        />
      </div>
    </SectionWrapper>
  );
}
