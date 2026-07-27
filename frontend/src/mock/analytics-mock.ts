export type ModelType = "XGBOOST" | "LIGHTGBM";

export interface ModelPerformanceMetrics {
  readonly modelType: ModelType;
  readonly modelName: string;
  readonly isProduction: boolean;
  readonly macroF1Pct: number;
  readonly accuracyPct: number;
  readonly precisionPct: number;
  readonly recallPct: number;
  readonly rocAuc: number;
  readonly inferenceLatencyMs: number;
  readonly predictionThroughputTps: number;
  readonly memoryUsageMb: number;
  readonly cpuUsagePct: number;
  readonly falsePositivesCount: number;
  readonly falseNegativesCount: number;
  readonly detectionRatePct: number;
  readonly trainingTimeMinutes: number;
}

export interface ConfusionMatrixData {
  readonly truePositives: number;
  readonly falsePositives: number;
  readonly trueNegatives: number;
  readonly falseNegatives: number;
  readonly totalSamples: number;
}

export interface RocCurvePoint {
  readonly falsePositiveRate: number;
  readonly truePositiveRate: number;
}

export interface PrCurvePoint {
  readonly recall: number;
  readonly precision: number;
}

export const MODEL_PERFORMANCE_DATA: Record<ModelType, ModelPerformanceMetrics> = {
  XGBOOST: {
    modelType: "XGBOOST",
    modelName: "NetSentry XGBoost Core v2.4 (CICIDS2017)",
    isProduction: true,
    macroF1Pct: 99.4,
    accuracyPct: 99.6,
    precisionPct: 99.5,
    recallPct: 99.3,
    rocAuc: 0.998,
    inferenceLatencyMs: 0.12,
    predictionThroughputTps: 14280,
    memoryUsageMb: 412,
    cpuUsagePct: 14.2,
    falsePositivesCount: 12,
    falseNegativesCount: 18,
    detectionRatePct: 99.7,
    trainingTimeMinutes: 18.5,
  },
  LIGHTGBM: {
    modelType: "LIGHTGBM",
    modelName: "LightGBM Baseline v3.3 (Comparison)",
    isProduction: false,
    macroF1Pct: 97.8,
    accuracyPct: 98.1,
    precisionPct: 97.9,
    recallPct: 97.7,
    rocAuc: 0.985,
    inferenceLatencyMs: 0.34,
    predictionThroughputTps: 9800,
    memoryUsageMb: 680,
    cpuUsagePct: 28.4,
    falsePositivesCount: 84,
    falseNegativesCount: 112,
    detectionRatePct: 96.4,
    trainingTimeMinutes: 11.2,
  },
};

export const CONFUSION_MATRICES: Record<ModelType, ConfusionMatrixData> = {
  XGBOOST: {
    truePositives: 184200,
    falsePositives: 12,
    trueNegatives: 815770,
    falseNegatives: 18,
    totalSamples: 1000000,
  },
  LIGHTGBM: {
    truePositives: 178500,
    falsePositives: 84,
    trueNegatives: 810304,
    falseNegatives: 112,
    totalSamples: 1000000,
  },
};

export const ROC_CURVES: Record<ModelType, readonly RocCurvePoint[]> = {
  XGBOOST: [
    { falsePositiveRate: 0.0, truePositiveRate: 0.0 },
    { falsePositiveRate: 0.001, truePositiveRate: 0.96 },
    { falsePositiveRate: 0.005, truePositiveRate: 0.994 },
    { falsePositiveRate: 0.01, truePositiveRate: 0.998 },
    { falsePositiveRate: 0.05, truePositiveRate: 0.999 },
    { falsePositiveRate: 1.0, truePositiveRate: 1.0 },
  ],
  LIGHTGBM: [
    { falsePositiveRate: 0.0, truePositiveRate: 0.0 },
    { falsePositiveRate: 0.01, truePositiveRate: 0.88 },
    { falsePositiveRate: 0.03, truePositiveRate: 0.95 },
    { falsePositiveRate: 0.08, truePositiveRate: 0.985 },
    { falsePositiveRate: 0.15, truePositiveRate: 0.99 },
    { falsePositiveRate: 1.0, truePositiveRate: 1.0 },
  ],
};

export const PR_CURVES: Record<ModelType, readonly PrCurvePoint[]> = {
  XGBOOST: [
    { recall: 0.0, precision: 1.0 },
    { recall: 0.5, precision: 0.999 },
    { recall: 0.9, precision: 0.997 },
    { recall: 0.993, precision: 0.995 },
    { recall: 1.0, precision: 0.94 },
  ],
  LIGHTGBM: [
    { recall: 0.0, precision: 1.0 },
    { recall: 0.5, precision: 0.99 },
    { recall: 0.85, precision: 0.982 },
    { recall: 0.977, precision: 0.979 },
    { recall: 1.0, precision: 0.88 },
  ],
};
