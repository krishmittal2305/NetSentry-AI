"use client";

import React, { Component, type ErrorInfo, type ReactNode } from "react";
import { AlertTriangle, RotateCcw, ShieldAlert } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { CardTitle, BodyLarge } from "@/components/ui/typography";

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

/**
 * Enterprise Security Operations Center Error Boundary catching render
 * exceptions and displaying a diagnostic recovery UI.
 */
export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error("NetSentry AI ErrorBoundary Caught Exception:", error, errorInfo);
  }

  handleReset = (): void => {
    this.setState({ hasError: false, error: null });
  };

  render(): ReactNode {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="w-full min-h-[400px] flex items-center justify-center p-6 bg-canvas">
          <GlassCard
            variant="default"
            borderStyle="threat-red"
            className="max-w-xl p-8 space-y-6 shadow-glow-threat text-center"
          >
            <div className="w-16 h-16 rounded-full bg-red-500/20 border border-red-500/50 flex items-center justify-center text-red-400 mx-auto animate-pulse">
              <AlertTriangle className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <CardTitle className="text-xl sm:text-2xl text-red-400">
                SOC TELEMETRY STREAM EXCEPTION
              </CardTitle>
              <BodyLarge className="text-slate-300">
                A rendering exception occurred within the NetSentry AI control
                center. No data was lost. The simulation engine can be safely
                reinitialized.
              </BodyLarge>
            </div>

            {this.state.error && (
              <div className="p-3 rounded-button bg-slate-950/80 border border-slate-800 text-left font-mono text-xs text-red-300 overflow-x-auto">
                <code>{this.state.error.toString()}</code>
              </div>
            )}

            <div className="flex items-center justify-center gap-4 pt-2">
              <button
                type="button"
                onClick={this.handleReset}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-button bg-red-500 hover:bg-red-400 text-slate-950 font-mono font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-glow-threat"
              >
                <RotateCcw className="w-4 h-4" />
                <span>REINITIALIZE CONTROL CENTER</span>
              </button>
            </div>
          </GlassCard>
        </div>
      );
    }

    return this.props.children;
  }
}
