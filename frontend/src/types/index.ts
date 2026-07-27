import { type ThreatFamily } from "@/tokens/design-system";

export type { ThreatFamily };

export interface ArchitectureNode {
  readonly id: string;
  readonly label: string;
  readonly subtitle: string;
  readonly category:
    | "INGRESS"
    | "FASTAPI"
    | "PREPROCESSOR"
    | "ML_ENGINE"
    | "SHAP"
    | "FORECAST"
    | "SOC_DASHBOARD";
  readonly purpose: string;
  readonly technology: string;
  readonly responsibilities: readonly string[];
  readonly dataFlowIn: string;
  readonly dataFlowOut: string;
  readonly latencyMs: number;
}

export interface ArchitectureConnection {
  readonly source: string;
  readonly target: string;
  readonly label: string;
  readonly protocol: string;
}

export interface TelemetryKpi {
  readonly id: string;
  readonly label: string;
  readonly value: number;
  readonly unit: string;
  readonly changeValue?: string;
  readonly isPositive?: boolean;
}

export interface ProblemStage {
  readonly id: number;
  readonly title: string;
  readonly subtitle: string;
  readonly packetCount: number;
  readonly anomalyRatio: number;
  readonly description: string;
}
