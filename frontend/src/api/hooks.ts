"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { netSentryApi } from "./endpoints";
import {
  type HealthResponse,
  type PredictRequest,
  type PredictResponse,
  type BatchPredictRequest,
  type RecentPredictionsResponse,
  type ForecastResponse,
  type ApiError,
} from "@/types/api";

export const API_QUERY_KEYS = {
  health: ["netsentry", "health"] as const,
  recentPredictions: (limit: number) => ["netsentry", "predict", "recent", limit] as const,
  forecast: (horizon: number) => ["netsentry", "forecast", horizon] as const,
};

/**
 * Hook to monitor SOC inference engine health with automatic 30s background polling.
 */
export function useHealthQuery() {
  return useQuery<HealthResponse, ApiError>({
    queryKey: API_QUERY_KEYS.health,
    queryFn: () => netSentryApi.getHealth(),
    refetchInterval: 30000,
    staleTime: 15000,
    retry: 1,
  });
}

/**
 * Hook to inspect individual network flows with optimistic query cache updates.
 */
export function usePredictMutation() {
  const queryClient = useQueryClient();

  return useMutation<PredictResponse, ApiError, PredictRequest>({
    mutationFn: (req) => netSentryApi.predictFlow(req),
    onSuccess: (newPrediction) => {
      // Optimistically update recent predictions feed in React Query cache
      queryClient.setQueryData<RecentPredictionsResponse | undefined>(
        API_QUERY_KEYS.recentPredictions(10),
        (old) => {
          if (!old) return undefined;
          return {
            ...old,
            count: old.count + 1,
            predictions: [newPrediction, ...old.predictions.slice(0, 9)],
          };
        }
      );
    },
  });
}

/**
 * Hook to execute high-throughput batch DPI inspections.
 */
export function useBatchPredictMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (req: BatchPredictRequest) => netSentryApi.predictBatch(req),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["netsentry", "predict"] });
    },
  });
}

/**
 * Hook to retrieve live threat feed alerts with 15s polling.
 */
export function useRecentPredictionsQuery(limit = 10) {
  return useQuery<RecentPredictionsResponse, ApiError>({
    queryKey: API_QUERY_KEYS.recentPredictions(limit),
    queryFn: () => netSentryApi.getRecentPredictions(limit),
    refetchInterval: 15000,
    staleTime: 10000,
  });
}

/**
 * Hook to fetch Prophet-ARIMA hybrid future ingress traffic projections.
 */
export function useForecastQuery(horizonMinutes = 60) {
  return useQuery<ForecastResponse, ApiError>({
    queryKey: API_QUERY_KEYS.forecast(horizonMinutes),
    queryFn: () => netSentryApi.getForecast(horizonMinutes),
    staleTime: 60000,
  });
}
