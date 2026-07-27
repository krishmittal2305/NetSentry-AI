"use client";

import React, { useEffect, useState } from "react";
import { Sparkles, ArrowRight, Terminal, CheckCircle2 } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { CardTitle } from "@/components/ui/typography";
import { type ShapExplanationProfile } from "@/mock/shap-mock";

export interface NaturalLanguagePanelProps {
  profile: ShapExplanationProfile;
  selectedFeatureId: string | null;
}

/**
 * Natural Language Explanation Panel generating automated SOC human-readable
 * causal attribution sentences with typewriter animation and Decision Path tracing.
 */
export function NaturalLanguagePanel({
  profile,
  selectedFeatureId,
}: NaturalLanguagePanelProps) {
  const [displayedText, setDisplayedText] = useState("");
  const fullText = profile.naturalLanguageExplanation;

  // Typewriter animation effect when profile changes
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setDisplayedText(fullText);
      return;
    }

    setDisplayedText("");
    let index = 0;
    const interval = setInterval(() => {
      index++;
      setDisplayedText(fullText.slice(0, index));
      if (index >= fullText.length) {
        clearInterval(interval);
      }
    }, 15);

    return () => clearInterval(interval);
  }, [fullText]);

  const activeFeature = profile.features.find(
    (f) => f.id === selectedFeatureId
  );

  return (
    <GlassCard variant="elevated" borderStyle="specular" className="p-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-purple-400" />
          <CardTitle className="text-lg sm:text-xl">
            Automated SOC Natural Language Synthesis
          </CardTitle>
        </div>
        <span className="text-xs font-mono text-purple-400">
          LOCAL SHAP NLP STUDIO
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-5">
        {/* Left 7 Cols: Typewriter Explanation Box */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-4 rounded-widget bg-slate-950/90 border border-slate-800/80 font-mono text-sm sm:text-base text-slate-200 leading-relaxed min-h-[96px]">
            <span>{displayedText}</span>
            {displayedText.length < fullText.length && (
              <span className="inline-block w-2 h-4 bg-purple-400 ml-1 animate-pulse" />
            )}
          </div>

          {/* Active Feature Spotlight on Hover */}
          {activeFeature ? (
            <div className="p-3.5 rounded-button bg-purple-500/10 border border-purple-500/40 text-xs font-mono text-purple-200 flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-white">
                  SPOTLIGHT ({activeFeature.featureName}):
                </span>{" "}
                {activeFeature.description} (Raw Value:{" "}
                <span className="text-sky-300">{activeFeature.rawValue}</span>,
                SHAP Impact:{" "}
                <span className="text-red-400">
                  {activeFeature.isPositive ? "+" : ""}
                  {activeFeature.shapValue}
                </span>
                )
              </div>
            </div>
          ) : (
            <div className="text-xs font-mono text-slate-400">
              Hover over any feature in the ranking chart to inspect exact causal
              weights.
            </div>
          )}
        </div>

        {/* Right 5 Cols: XGBoost Decision Flow Path */}
        <div className="lg:col-span-5 p-4 rounded-widget bg-slate-950/70 border border-slate-800 space-y-3">
          <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400 uppercase">
            <Terminal className="w-3.5 h-3.5 text-sky-400" />
            <span>XGBOOST TREE DECISION PATH</span>
          </div>

          <div className="space-y-2 font-mono text-xs">
            {profile.decisionPath.map((step, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 text-slate-300"
              >
                <ArrowRight className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span className="line-clamp-1">{step}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
