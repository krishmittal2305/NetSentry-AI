"use client";

import React, { useState, useEffect } from "react";
import { Activity, Radio, WifiOff, RefreshCw, CheckCircle2 } from "lucide-react";
import { useHealthQuery } from "@/api/hooks";
import { cn } from "@/utils/cn";

/**
 * Top-right floating Enterprise API Health Badge showing connection state
 * (ONLINE, DEGRADED, or SIMULATION FALLBACK) with offline detection and retry UI.
 */
export function ApiHealthBadge() {
  const { data, isLoading, isError, refetch } = useHealthQuery();
  const [isOffline, setIsOffline] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    if (typeof window !== "undefined") {
      setIsOffline(!window.navigator.onLine);
      window.addEventListener("online", handleOnline);
      window.addEventListener("offline", handleOffline);
    }

    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("online", handleOnline);
        window.removeEventListener("offline", handleOffline);
      }
    };
  }, []);

  const isSimMode =
    data?.status === "SIMULATION_MODE" || isOffline || isError || !data;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col-reverse items-end gap-2">
      {/* Primary Floating pill */}
      <button
        type="button"
        onClick={() => setIsExpanded((prev) => !prev)}
        className={cn(
          "flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border backdrop-blur-xl shadow-specular text-xs font-mono font-semibold transition-all cursor-pointer",
          isOffline
            ? "bg-red-950/90 border-red-500/60 text-red-300"
            : isSimMode
            ? "bg-slate-900/90 border-sky-500/50 text-sky-400 shadow-glow-cyan"
            : "bg-slate-950/90 border-emerald-500/50 text-emerald-400"
        )}
      >
        <span className="flex h-2 w-2 relative">
          <span
            className={cn(
              "animate-ping absolute inline-flex h-full w-full rounded-full opacity-75",
              isOffline
                ? "bg-red-400"
                : isSimMode
                ? "bg-sky-400"
                : "bg-emerald-400"
            )}
          />
          <span
            className={cn(
              "relative inline-flex rounded-full h-2 w-2",
              isOffline
                ? "bg-red-500"
                : isSimMode
                ? "bg-sky-400"
                : "bg-emerald-500"
            )}
          />
        </span>

        <span>
          {isLoading
            ? "INITIALIZING SOC MESH..."
            : isOffline
            ? "OFFLINE — LOCAL ENGINE"
            : isSimMode
            ? "SIMULATION ENGINE READY"
            : `API ONLINE (${data.version})`}
        </span>

        <Activity className="w-3.5 h-3.5 text-slate-400" />
      </button>

      {/* Expanded Inspection & Retry Drawer */}
      {isExpanded && (
        <div className="p-4 rounded-widget bg-slate-950/95 border border-slate-800 shadow-elevated w-72 text-xs font-mono space-y-3 animate-in fade-in-50 duration-200">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-slate-300 font-bold">
            <span>INFERENCE SERVER STATUS</span>
            <span
              className={
                isSimMode ? "text-sky-400" : "text-emerald-400"
              }
            >
              {isSimMode ? "SIMULATION MODE" : "PRODUCTION API"}
            </span>
          </div>

          <div className="space-y-1.5 text-slate-400">
            <div className="flex justify-between">
              <span>Model Core:</span>
              <span className="text-white">XGBoost v2.4</span>
            </div>
            <div className="flex justify-between">
              <span>Mesh Nodes:</span>
              <span className="text-white">16 Enterprise Zones</span>
            </div>
            <div className="flex justify-between">
              <span>Telemetry Feed:</span>
              <span className="text-emerald-400 font-bold">ACTIVE 60 FPS</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              refetch();
              setIsExpanded(false);
            }}
            className="w-full mt-2 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-sm bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 transition-all cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>PING BACKEND SERVER</span>
          </button>
        </div>
      )}
    </div>
  );
}
