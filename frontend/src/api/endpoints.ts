"use client";

import { apiClient } from "./client";
import {
  type HealthResponse,
  type PredictRequest,
  type PredictResponse,
  type BatchPredictRequest,
  type BatchPredictResponse,
  type RecentPredictionsResponse,
  type ForecastResponse,
} from "@/types/api";

/**
 * Reusable NetSentry AI API Endpoints abstraction wrapping /health, /predict,
 * /predict/batch, /predict/recent, and /forecast.
 */
export const netSentryApi = {
  /**
   * GET /health — Retrieve real-time SOC inference engine status & uptime.
   */
  async getHealth(): Promise<HealthResponse> {
    return apiClient<HealthResponse>("/health", {
      method: "GET",
      timeoutMs: 5000,
    });
  },

  /**
   * POST /predict — Inspect an individual network flow using XGBoost v2.4.
   */
  async predictFlow(request: PredictRequest): Promise<PredictResponse> {
    return apiClient<PredictResponse>("/predict", {
      method: "POST",
      body: JSON.stringify(request),
      timeoutMs: 8000,
    });
  },

  /**
   * POST /predict/batch — Execute batch DPI inference across multiple network flows.
   */
  async predictBatch(request: BatchPredictRequest): Promise<BatchPredictResponse> {
    return apiClient<BatchPredictResponse>("/predict/batch", {
      method: "POST",
      body: JSON.stringify(request),
      timeoutMs: 15000,
    });
  },

  /**
   * GET /predict/recent — Fetch the latest classified threat feed alerts.
   */
  async getRecentPredictions(limit = 10): Promise<RecentPredictionsResponse> {
    return apiClient<RecentPredictionsResponse>(`/predict/recent?limit=${limit}`, {
      method: "GET",
    });
  },

  /**
   * GET /forecast — Fetch Prophet-ARIMA hybrid 60-period ingress forecasts.
   */
  async getForecast(horizonMinutes = 60): Promise<ForecastResponse> {
    return apiClient<ForecastResponse>(`/forecast?horizon=${horizonMinutes}`, {
      method: "GET",
    });
  },
};
