export interface HealthResponse {
  status: "OK" | "DEGRADED" | "DOWN" | "SIMULATION_MODE";
  timestamp: string;
  version: string;
  uptimeSeconds: number;
  activeNodes: number;
  inferenceEngine: "XGBoost Core v2.4";
}

export interface PredictRequest {
  flowId?: string;
  sourceIp: string;
  destinationIp: string;
  sourcePort: number;
  destinationPort: number;
  protocol: "TCP" | "UDP" | "ICMP";
  packetCount: number;
  bytesCount: number;
  durationMs: number;
  synFlag: boolean;
  ackFlag: boolean;
  pshFlag: boolean;
}

export interface PredictResponse {
  flowId: string;
  prediction: "NORMAL" | "ATTACK";
  attackType: "DDOS" | "PORT_SCAN" | "BOTNET" | "BRUTE_FORCE" | "DOS" | "WEB_ATTACK" | "NONE";
  threatScore: number;
  confidencePct: number;
  inferenceLatencyMs: number;
  shapTopFeature: {
    feature: string;
    contribution: number;
  };
  recommendedSocAction: string;
}

export interface BatchPredictRequest {
  flows: PredictRequest[];
}

export interface BatchPredictResponse {
  totalFlows: number;
  threatsDetected: number;
  averageLatencyMs: number;
  predictions: PredictResponse[];
}

export interface RecentPredictionsResponse {
  timestamp: string;
  count: number;
  predictions: PredictResponse[];
}

export interface ForecastPoint {
  timestamp: string;
  ingressTps: number;
  predictedTps: number;
  lowerBound: number;
  upperBound: number;
  anomalyScore: number;
}

export interface ForecastResponse {
  horizonMinutes: number;
  model: "Prophet-ARIMA Hybrid";
  points: ForecastPoint[];
}

export interface ApiError {
  status: number;
  code: string;
  message: string;
  details?: Record<string, unknown>;
}
