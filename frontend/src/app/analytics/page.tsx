"use client";

import React, { useEffect, useState } from "react";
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

export default function AnalyticsPage() {
  const searchParams = useSearchParams();
  const [profileId, setProfileId] = useState("ALRT-8902");

  useEffect(() => {
    const pId = searchParams.get("profileId");
    if (pId) {
      setProfileId(pId);
    }
  }, [searchParams]);

  return (
    <ErrorBoundary>
      <ApiHealthBadge />
      <div className="w-full flex flex-col space-y-12 pb-24">
        {/* Header padding to account for fixed navbar */}
        <div className="pt-24 px-6 max-w-7xl mx-auto w-full text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-white mb-6">
            AI <span className="text-purple-400">Analytics</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Evaluate model precision, exact SHAP causal attribution, and Prophet-ARIMA capacity forecasting metrics.
          </p>
        </div>

        <ShapSection initialProfileId={profileId} />
        <ForecastingSection />
        <AnalyticsSection />
      </div>
    </ErrorBoundary>
  );
}
