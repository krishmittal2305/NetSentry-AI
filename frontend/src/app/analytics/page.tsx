"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ErrorBoundary } from "@/components/global/error-boundary";
import { ApiHealthBadge } from "@/components/global/api-health-badge";
import { SectionLoaderSkeleton } from "@/components/global/loading-state";
import dynamic from "next/dynamic";

const ShapSection = dynamic(
  () =>
    import("@/components/narrative/05-shap/shap-section").then((m) => m.ShapSection),
  { loading: () => <SectionLoaderSkeleton /> }
);
const ForecastingSection = dynamic(
  () =>
    import("@/components/narrative/06-forecasting/forecasting-section").then(
      (m) => m.ForecastingSection
    ),
  { loading: () => <SectionLoaderSkeleton /> }
);
const AnalyticsSection = dynamic(
  () =>
    import("@/components/narrative/09-analytics/analytics-section").then(
      (m) => m.AnalyticsSection
    ),
  { loading: () => <SectionLoaderSkeleton /> }
);

function AnalyticsContent() {
  const searchParams = useSearchParams();
  const [profileId, setProfileId] = useState("ALRT-8902");

  useEffect(() => {
    const pId = searchParams.get("profileId");
    if (pId) setProfileId(pId);
  }, [searchParams]);

  return (
    <div className="w-full flex flex-col pb-24">
      {/* Page Header */}
      <div className="pt-16 pb-12 px-6 max-w-4xl mx-auto w-full text-center space-y-5">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/25 text-xs font-medium text-purple-400">
          AI Diagnostics
        </div>
        <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl tracking-tight text-white leading-[1.1]">
          AI{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">
            Analytics
          </span>
        </h1>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Evaluate model precision, inspect SHAP causal attribution, and
          monitor Prophet capacity forecasting metrics.
        </p>
      </div>

      <div className="network-divider max-w-xl mx-auto mb-12" />

      <div className="space-y-16">
        <ShapSection initialProfileId={profileId} />
        <ForecastingSection />
        <AnalyticsSection />
      </div>
    </div>
  );
}

export default function AnalyticsPage() {
  return (
    <ErrorBoundary>
      <ApiHealthBadge />
      <Suspense fallback={<SectionLoaderSkeleton />}>
        <AnalyticsContent />
      </Suspense>
    </ErrorBoundary>
  );
}
