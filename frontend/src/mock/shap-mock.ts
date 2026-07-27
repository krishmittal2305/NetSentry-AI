import { type ThreatFamily } from "@/tokens/design-system";

export interface ShapFeatureContribution {
  readonly id: string;
  readonly featureName: string;
  readonly rawValue: string | number;
  readonly shapValue: number; // Positive increases attack probability, negative reduces
  readonly isPositive: boolean; // true if pushing toward attack class
  readonly rank: number;
  readonly description: string;
}

export interface ShapExplanationProfile {
  readonly threatId: string;
  readonly family: ThreatFamily;
  readonly confidence: number;
  readonly baseProbability: number; // e.g. 14.2%
  readonly outputProbability: number; // e.g. 99.7%
  readonly naturalLanguageExplanation: string;
  readonly features: readonly ShapFeatureContribution[];
  readonly decisionPath: readonly string[];
}

export const SHAP_EXPLANATION_PROFILES: Record<string, ShapExplanationProfile> = {
  "ALRT-8902": {
    threatId: "ALRT-8902",
    family: "DDoS",
    confidence: 99.7,
    baseProbability: 14.2,
    outputProbability: 99.7,
    naturalLanguageExplanation:
      "Threat classified as DDoS because Flow Duration (+3.82), Packets/sec (+2.41), and Bwd Packet Length Max (-0.95) contributed most to exceeding the 95% threshold.",
    features: [
      {
        id: "feat-duration",
        featureName: "Flow Duration (μs)",
        rawValue: "14,280",
        shapValue: 3.82,
        isPositive: true,
        rank: 1,
        description:
          "High sustained duration characteristic of volumetric SYN floods without TCP FIN termination.",
      },
      {
        id: "feat-pps",
        featureName: "Packets/sec (TPS)",
        rawValue: "48,200",
        shapValue: 2.41,
        isPositive: true,
        rank: 2,
        description:
          "Packet frequency exceeds normal HTTPS baseline by 42x within a single IP session.",
      },
      {
        id: "feat-fwd-len",
        featureName: "Fwd Packet Length Std",
        rawValue: "412.4",
        shapValue: 1.84,
        isPositive: true,
        rank: 3,
        description:
          "High standard deviation in forward packet lengths indicating automated padding payloads.",
      },
      {
        id: "feat-bwd-max",
        featureName: "Bwd Packet Length Max",
        rawValue: "64",
        shapValue: -0.95,
        isPositive: false,
        rank: 4,
        description:
          "Small backward response packets slightly mitigate probability, typical of unanswered SYN/ACKs.",
      },
      {
        id: "feat-iat-mean",
        featureName: "Flow IAT Mean (μs)",
        rawValue: "0.12",
        shapValue: 1.43,
        isPositive: true,
        rank: 5,
        description:
          "Extremely short inter-arrival time between packets confirms machine-rate injection.",
      },
      {
        id: "feat-fin-flag",
        featureName: "FIN Flag Count",
        rawValue: "0",
        shapValue: 0.98,
        isPositive: true,
        rank: 6,
        description: "Zero FIN flags observed; stream was forcibly held open.",
      },
    ],
    decisionPath: [
      "Ingress Flow -> scikit-learn FeatureClipper",
      "XGBoost Tree #14 Node 0: Flow Duration > 10,000 μs (TRUE)",
      "XGBoost Tree #14 Node 2: Packets/sec > 25,000 TPS (TRUE)",
      "SHAP TreeExplainer Waterfall Summation -> 99.7% DDoS Probability",
    ],
  },
  "ALRT-8901": {
    threatId: "ALRT-8901",
    family: "PortScan",
    confidence: 98.2,
    baseProbability: 14.2,
    outputProbability: 98.2,
    naturalLanguageExplanation:
      "Threat classified as PortScan because FIN Flag Count (+2.88), Flow IAT Mean (+1.94), and SYN Flag Count (+1.45) reveal systematic port reconnaissance.",
    features: [
      {
        id: "feat-fin-flag",
        featureName: "FIN Flag Count",
        rawValue: "18",
        shapValue: 2.88,
        isPositive: true,
        rank: 1,
        description:
          "Repeated FIN probe flags aimed at eliciting RST responses from closed target ports.",
      },
      {
        id: "feat-iat-mean",
        featureName: "Flow IAT Mean (μs)",
        rawValue: "890",
        shapValue: 1.94,
        isPositive: true,
        rank: 2,
        description: "Regular sub-millisecond stepping across sequential target port numbers.",
      },
      {
        id: "feat-syn-flag",
        featureName: "SYN Flag Count",
        rawValue: "42",
        shapValue: 1.45,
        isPositive: true,
        rank: 3,
        description: "High volume of uncompleted TCP SYN handshakes.",
      },
      {
        id: "feat-fwd-len",
        featureName: "Fwd Packet Length Std",
        rawValue: "0.0",
        shapValue: -0.42,
        isPositive: false,
        rank: 4,
        description: "Uniform packet sizes characteristic of scanner headers without data body.",
      },
    ],
    decisionPath: [
      "Ingress Flow -> scikit-learn FeatureClipper",
      "XGBoost Tree #08 Node 0: FIN Flag Count > 5 (TRUE)",
      "XGBoost Tree #08 Node 1: SYN Flag Count > 15 (TRUE)",
      "SHAP TreeExplainer Waterfall Summation -> 98.2% PortScan Probability",
    ],
  },
  "ALRT-8900": {
    threatId: "ALRT-8900",
    family: "Botnet",
    confidence: 99.4,
    baseProbability: 14.2,
    outputProbability: 99.4,
    naturalLanguageExplanation:
      "Threat classified as Botnet because Bwd Packet Length Std (+3.12), Idle Mean (+2.10), and Subflow Bwd Bytes (+1.34) match command-and-control beaconing.",
    features: [
      {
        id: "feat-bwd-std",
        featureName: "Bwd Packet Length Std",
        rawValue: "1,240.2",
        shapValue: 3.12,
        isPositive: true,
        rank: 1,
        description:
          "High variance in backward payload sizes typical of encrypted C2 command instruction downloads.",
      },
      {
        id: "feat-idle-mean",
        featureName: "Idle Mean (s)",
        rawValue: "60.4",
        shapValue: 2.1,
        isPositive: true,
        rank: 2,
        description: "Exact 60-second periodic heartbeat beacon interval.",
      },
      {
        id: "feat-subflow-bwd",
        featureName: "Subflow Bwd Bytes",
        rawValue: "4,820",
        shapValue: 1.34,
        isPositive: true,
        rank: 3,
        description: "Subflow bytes correlate with known Ares/Mirai botnet payload signatures.",
      },
    ],
    decisionPath: [
      "Ingress Flow -> scikit-learn FeatureClipper",
      "XGBoost Tree #22 Node 0: Idle Mean in [59.0, 61.0] (TRUE)",
      "XGBoost Tree #22 Node 3: Bwd Packet Length Std > 800 (TRUE)",
      "SHAP TreeExplainer Waterfall Summation -> 99.4% Botnet Probability",
    ],
  },
};
