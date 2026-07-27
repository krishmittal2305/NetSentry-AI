export interface TimeSeriesPoint {
  readonly timestamp: string; // HH:mm format
  readonly actualTps?: number;
  readonly predictedTps?: number;
  readonly lowerBound?: number;
  readonly upperBound?: number;
  readonly isAnomaly?: boolean;
}

export interface ForecastSummaryMetrics {
  readonly currentTps: number;
  readonly predictedPeakTps: number;
  readonly peakTimestamp: string;
  readonly saturationThresholdTps: number;
  readonly timeToSaturationMinutes: number | null;
  readonly riskLevel: "CRITICAL" | "ELEVATED" | "NOMINAL";
  readonly recommendedAction: string;
}

export interface HeatmapCell {
  readonly day: "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";
  readonly hour: number; // 0 to 23
  readonly trafficLoadPct: number; // 0 to 100
  readonly attackRiskScore: number; // 0.0 to 1.0
}

/**
 * Generates 120 time periods (60 historical + 60 forecast periods at 5-minute intervals)
 * modeling enterprise network traffic with diurnal seasonality and a projected DDoS surge.
 */
export function generateEnterpriseForecastSeries(): {
  series: readonly TimeSeriesPoint[];
  summary: ForecastSummaryMetrics;
  heatmap: readonly HeatmapCell[];
} {
  const points: TimeSeriesPoint[] = [];
  const baseTime = new Date();
  baseTime.setHours(18, 0, 0, 0); // Start historical window at 18:00

  // 60 Historical Points (Past 5 hours)
  for (let i = 0; i < 60; i++) {
    const t = new Date(baseTime.getTime() + i * 5 * 60 * 1000);
    const hh = String(t.getHours()).padStart(2, "0");
    const mm = String(t.getMinutes()).padStart(2, "0");
    const timestamp = `${hh}:${mm}`;

    // Normal sinusoidal load 11,000 to 15,000 TPS with noise
    const diurnal = Math.sin((i / 60) * Math.PI) * 2800;
    const noise = (Math.random() - 0.5) * 800;
    const actualTps = Math.floor(12500 + diurnal + noise);

    points.push({
      timestamp,
      actualTps,
      predictedTps: undefined,
      lowerBound: undefined,
      upperBound: undefined,
      isAnomaly: false,
    });
  }

  // 60 Forecast Points (Next 5 hours into the future)
  let predictedPeakTps = 0;
  let peakTimestamp = "01:20";
  let firstSaturationIdx: number | null = null;
  const saturationThresholdTps = 24000; // Capacity limit

  for (let j = 60; j < 120; j++) {
    const t = new Date(baseTime.getTime() + j * 5 * 60 * 1000);
    const hh = String(t.getHours()).padStart(2, "0");
    const mm = String(t.getMinutes()).padStart(2, "0");
    const timestamp = `${hh}:${mm}`;

    // Future surge modeling a coordinated DDoS ramp peaking at j=90 (2.5 hours ahead)
    const surgeProgress = Math.exp(-Math.pow((j - 92) / 12, 2)) * 13500;
    const diurnal = Math.sin((j / 60) * Math.PI) * 3100;
    const predictedTps = Math.floor(13200 + diurnal + surgeProgress);
    const confidenceMargin = Math.floor(600 + (j - 60) * 22); // Confidence widens over time

    if (predictedTps > predictedPeakTps) {
      predictedPeakTps = predictedTps;
      peakTimestamp = timestamp;
    }

    if (predictedTps >= saturationThresholdTps && firstSaturationIdx === null) {
      firstSaturationIdx = j - 60;
    }

    points.push({
      timestamp,
      actualTps: undefined,
      predictedTps,
      lowerBound: Math.max(0, predictedTps - confidenceMargin),
      upperBound: predictedTps + confidenceMargin,
      isAnomaly: predictedTps > saturationThresholdTps,
    });
  }

  const summary: ForecastSummaryMetrics = {
    currentTps: 14280,
    predictedPeakTps,
    peakTimestamp,
    saturationThresholdTps,
    timeToSaturationMinutes:
      firstSaturationIdx !== null ? firstSaturationIdx * 5 : null,
    riskLevel: predictedPeakTps > saturationThresholdTps ? "CRITICAL" : "ELEVATED",
    recommendedAction:
      predictedPeakTps > saturationThresholdTps
        ? `Pre-provision +4 Cloudflare scrubbing instances before peak window at ${peakTimestamp}.`
        : "Maintain existing firewall rate-limiting policies.",
  };

  // Generate 24x7 Enterprise Temporal Traffic Heatmap (7 days x 24 hours)
  const days: ("Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun")[] = [
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat",
    "Sun",
  ];
  const heatmap: HeatmapCell[] = [];

  days.forEach((day, dIdx) => {
    for (let h = 0; h < 24; h++) {
      // Business hours peak (09:00 - 17:00)
      const isWorkHour = h >= 9 && h <= 17;
      const isWeekend = dIdx >= 5;
      const baseLoad = isWeekend ? 35 : isWorkHour ? 78 : 45;
      const hourNoise = Math.floor((Math.random() - 0.5) * 12);
      const trafficLoadPct = Math.min(100, Math.max(15, baseLoad + hourNoise));

      // Higher attack risk in late night hours (01:00 - 04:00) on weekdays
      const isNight = h >= 1 && h <= 4;
      const attackRiskScore = Number(
        (
          (isNight && !isWeekend ? 0.82 : isWorkHour ? 0.35 : 0.18) +
          (Math.random() * 0.1 - 0.05)
        ).toFixed(2)
      );

      heatmap.push({
        day,
        hour: h,
        trafficLoadPct,
        attackRiskScore,
      });
    }
  });

  return { series: points, summary, heatmap };
}

export const FORECAST_DATA = generateEnterpriseForecastSeries();
