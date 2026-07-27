"use client";

import dynamic from "next/dynamic";
import React, { type ComponentProps } from "react";
import type PlotComponent from "react-plotly.js";

// Dynamically import Plotly via factory and plotly.js-dist-min with SSR disabled
// This prevents Next.js / Webpack from looking for full plotly.js/dist/plotly
const PlotlyDynamic = dynamic(
  async () => {
    const createPlotlyComponent = (await import("react-plotly.js/factory")).default;
    const Plotly = await import("plotly.js-dist-min");
    return createPlotlyComponent(Plotly.default || Plotly);
  },
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full min-h-[300px] flex items-center justify-center bg-slate-900/40 rounded-widget border border-slate-800 animate-pulse">
        <span className="text-xs font-mono text-slate-400">
          LOADING WEBGL PLOTLY STUDIO...
        </span>
      </div>
    ),
  }
);

export type PlotlyWrapperProps = ComponentProps<typeof PlotComponent>;

/**
 * SSR-safe dynamic wrapper around react-plotly.js using plotly.js-dist-min factory.
 * Handles responsive window resizing and dark-mode layout defaults.
 */
export function PlotlyWrapper(props: PlotlyWrapperProps) {
  return <PlotlyDynamic useResizeHandler className="w-full h-full" {...props} />;
}
