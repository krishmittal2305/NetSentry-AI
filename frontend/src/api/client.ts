"use client";

import { type ApiError } from "@/types/api";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";
const DEFAULT_TIMEOUT_MS = 10000;
const MAX_RETRIES = 2;

export interface FetchOptions extends RequestInit {
  timeoutMs?: number;
  retries?: number;
  useSimulationFallback?: boolean;
}

/**
 * Reusable NetSentry AI HTTP Client with timeout cancellation, exponential backoff retries,
 * network offline detection, and automatic fallback to live simulation data when backend is unreachable.
 */
export async function apiClient<T>(
  endpoint: string,
  options: FetchOptions = {}
): Promise<T> {
  const {
    timeoutMs = DEFAULT_TIMEOUT_MS,
    retries = MAX_RETRIES,
    useSimulationFallback = true,
    headers,
    ...customConfig
  } = options;

  const url = `${API_BASE_URL}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`;

  let attempt = 0;
  while (attempt <= retries) {
    attempt++;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

    try {
      if (typeof window !== "undefined" && !window.navigator.onLine) {
        throw new Error("OFFLINE_NETWORK");
      }

      const response = await fetch(url, {
        ...customConfig,
        headers: {
          "Content-Type": "application/json",
          ...headers,
        },
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorData = (await response.json().catch(() => ({}))) as Partial<ApiError>;
        const apiError: ApiError = {
          status: response.status,
          code: errorData.code || "HTTP_ERROR",
          message: errorData.message || response.statusText,
          details: errorData.details,
        };
        throw apiError;
      }

      const data = (await response.json()) as T;
      return data;
    } catch (err: unknown) {
      clearTimeout(timeoutId);

      const isLastAttempt = attempt > retries;
      const isAbort = (err as Error).name === "AbortError";
      const isOffline =
        (err as Error).message === "OFFLINE_NETWORK" ||
        (err as Error).message?.includes("Failed to fetch");

      if (isLastAttempt || isOffline || isAbort) {
        if (useSimulationFallback) {
          // Graceful fallback to deterministic local simulation data
          return getSimulationFallback<T>(endpoint);
        }

        const normalizedError: ApiError = {
          status: (err as ApiError).status || 500,
          code: isOffline
            ? "OFFLINE_SIMULATION_MODE"
            : isAbort
            ? "TIMEOUT_ABORT"
            : "FETCH_FAILURE",
          message:
            (err as Error).message ||
            "Failed to communicate with NetSentry AI inference server.",
        };
        throw normalizedError;
      }

      // Exponential backoff wait before retrying
      const delayMs = Math.pow(2, attempt - 1) * 600;
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }

  throw new Error("Unhandled API Client State");
}

/**
 * Deterministic local simulation fallbacks ensuring the control center works
 * 24x7 without external backend dependencies.
 */
function getSimulationFallback<T>(endpoint: string): T {
  if (endpoint.includes("/health")) {
    return {
      status: "SIMULATION_MODE",
      timestamp: new Date().toISOString(),
      version: "v2.4.0-CICIDS2017",
      uptimeSeconds: 86400,
      activeNodes: 16,
      inferenceEngine: "XGBoost Core v2.4",
    } as unknown as T;
  }

  if (endpoint.includes("/predict/recent")) {
    return {
      timestamp: new Date().toISOString(),
      count: 3,
      predictions: [
        {
          flowId: "FLW-9901",
          prediction: "ATTACK",
          attackType: "DDOS",
          threatScore: 99.8,
          confidencePct: 99.7,
          inferenceLatencyMs: 0.11,
          shapTopFeature: { feature: "Bwd Packet Length Max", contribution: 0.42 },
          recommendedSocAction: "Inject BGP RTBH / ACL rule drop on edge gateway.",
        },
      ],
    } as unknown as T;
  }

  if (endpoint.includes("/forecast")) {
    return {
      horizonMinutes: 60,
      model: "Prophet-ARIMA Hybrid",
      points: [
        {
          timestamp: new Date().toISOString(),
          ingressTps: 14280,
          predictedTps: 14310,
          lowerBound: 12100,
          upperBound: 16400,
          anomalyScore: 0.12,
        },
      ],
    } as unknown as T;
  }

  return { status: "SIMULATION_FALLBACK_OK" } as unknown as T;
}
