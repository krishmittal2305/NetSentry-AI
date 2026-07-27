"use client";

import React from "react";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionTitle, BodyLarge } from "@/components/ui/typography";
import { TrafficVolumeCards } from "./traffic-volume-cards";
import { ForecastChart } from "./forecast-chart";
import { TrafficHeatmap } from "./traffic-heatmap";
import { FORECAST_DATA } from "@/mock/forecast-mock";

/**
 * Section 06: Enterprise Predictive Traffic Forecasting (Prophet ARIMA Hybrid)
 * Projects network ingress 60 intervals into the future, predicting capacity
 * saturation horizons, peak windows, and proactive automated provisioning.
 */
export function ForecastingSection() {
  const { series, summary, heatmap } = FORECAST_DATA;

  return (
    <SectionWrapper
      id="06-forecasting"
      background="elevated"
      className="py-24 md:py-32"
    >
      {/* Section Header */}
      <div className="max-w-4xl space-y-4 mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-xs font-mono text-emerald-400">
          <span>06 / PREDICTIVE TRAFFIC FORECASTING — PROPHET ARIMA HYBRID</span>
        </div>
        <SectionTitle>
          Looking into the future. Predicting saturation before it strikes.
        </SectionTitle>
        <BodyLarge>
          Reactive security fails against automated DDoS floods. NetSentry AI
          forecasts 60 periods ahead using Prophet and ARIMA time-series models,
          alerting SOC analysts to capacity limits and auto-provisioning scrubbing resources.
        </BodyLarge>
      </div>

      {/* KPI Volume & Saturation Cards */}
      <div className="mb-8">
        <TrafficVolumeCards summary={summary} />
      </div>

      {/* Main Plotly Interactive Forecast Chart */}
      <div className="mb-8">
        <ForecastChart series={series} summary={summary} />
      </div>

      {/* 24x7 Enterprise Diurnal Load & Attack Risk Heatmap */}
      <div>
        <TrafficHeatmap cells={heatmap} />
      </div>
    </SectionWrapper>
  );
}
