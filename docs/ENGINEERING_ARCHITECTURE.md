# NetSentry AI — Principal Engineering Architecture Specification

> **Document Type:** Principal Engineering & System Architecture Blueprint  
> **Target Audience:** Frontend Engineering Team (20 Engineers), Core Platform Architects, DevOps Engineers  
> **Tech Stack Target:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, anime.js, React Three Fiber / Three.js, D3.js, Plotly.js, React Force Graph, shadcn/ui, Lenis Scroll, Framer Motion, Zustand, React Query, Lucide Icons  
> **Source of Truth:** NetSentry AI Design Blueprint (`docs/DESIGN_BLUEPRINT.md`) & FastAPI Backend (`netsentry.api.main:app`)

---

## 1. Project Architecture & Complete Folder Structure

To support an enterprise-scale cinematic storytelling experience with 11 narrative sections, real-time telemetry streaming, GPU-accelerated 3D topologies, and exact mathematical visualizations without bundle bloat, we adopt a **Feature-First Clean Architecture** with strict layer separation.

```
frontend/
├── src/
│   ├── app/                         # Next.js 15 App Router root
│   │   ├── layout.tsx               # Root layout: Lenis scroll, theme, fonts
│   │   ├── page.tsx                 # Sequence orchestrator of 11 narrative acts
│   │   ├── loading.tsx              # Global fallback skeleton
│   │   └── error.tsx                # Global error boundary
│   ├── components/
│   │   ├── narrative/               # The 11 Keynote Story sections (100vh-250vh each)
│   │   │   ├── 01-hero/             # Hero Orbital Globe & Typography
│   │   │   ├── 02-problem/          # High-Speed Data Flood & Alert Fatigue
│   │   │   ├── 03-architecture/     # Animated SVG ML Pipeline
│   │   │   ├── 04-threat-feed/      # Streaming Live Ingress Table
│   │   │   ├── 05-shap-studio/      # D3.js Exact Causal Attribution Studio
│   │   │   ├── 06-forecasting/      # Plotly WebGL Prophet 60-Period Horizon
│   │   │   ├── 07-topology/         # Three.js 3D Force-Directed Enterprise Graph
│   │   │   ├── 08-simulator/        # Tactical Attack Command Deck
│   │   │   ├── 09-governance/       # Empirical Confusion Matrix & Performance
│   │   │   ├── 10-timeline/         # Executive Strategic Advantage Roadmap
│   │   │   └── 11-immunity/         # Enterprise Immunity Finale & CTA
│   │   ├── ui/                      # Highly reusable atomic design primitives
│   │   ├── visualizations/          # Engine-specific visualization modules
│   │   │   ├── d3/                  # Pure D3 SVG/Canvas renderers (SHAP, Matrix)
│   │   │   ├── plotly/              # WebGL line charts (Prophet forecast)
│   │   │   ├── three/               # React Three Fiber canvas & geometries
│   │   │   └── svg/                 # High-performance SVG data-flow pipes
│   │   └── layouts/                 # Structural containers (SectionWrapper, Grid)
│   ├── animations/                  # Centralized motion engine & controllers
│   │   ├── anime/                   # anime.js timeline definitions & scroll hooks
│   │   ├── framer/                  # Framer Motion layout & gesture variants
│   │   └── three/                   # 3D camera paths, lerps & shader animations
│   ├── hooks/                       # Custom React hooks (scroll, resize, sockets)
│   ├── providers/                   # Context providers (Theme, Lenis, Audio)
│   ├── contexts/                    # Pure React Context definitions
│   ├── stores/                      # Zustand global client stores (Simulation, UI)
│   ├── lib/                         # External client configurations & clients
│   │   ├── react-query/             # TanStack Query client & query keys
│   │   ├── lenis/                   # Smooth scroll controller & emitter
│   │   └── axios/                   # Axios / fetch HTTP client instances
│   ├── utils/                       # Pure mathematical & string helper functions
│   ├── types/                       # Core domain schemas (Threats, Flows, SHAP)
│   ├── constants/                   # Static taxanomies, color maps & routes
│   ├── config/                      # API endpoints & environment defaults
│   ├── styles/                      # Global CSS, Tailwind layers & typography
│   ├── services/                    # API client layer communicating with FastAPI
│   │   ├── predict.service.ts       # /predict and /predict/batch clients
│   │   ├── forecast.service.ts      # /forecast time-series client
│   │   └── health.service.ts        # /health telemetry and uptime client
│   ├── public/                      # Static assets, fonts, sounds & JSON mocks
│   └── tests/                       # Unit, integration, and visual regression
```

### 1.1 Architectural Rationale & Trade-Offs
* **Feature-First (`components/narrative/`) vs. Flat Components:** Isolating each of the 11 keynote sections into its own domain folder prevents component pollution. Each folder contains its own local subcomponents, hooks, and static configurations, ensuring that 20 engineers can work concurrently on different narrative sections without merge conflicts.
* **Separation of Visualization Engines (`visualizations/`):** Placing D3, Plotly, Three.js, and SVG renderers in separate subdirectories prevents bundle entanglement. A component in Section 04 importing a D3 renderer will not accidentally bundle Three.js or Plotly.
* **Service Layer Separation (`services/`):** Components never call `fetch()` directly. All REST requests pass through typed service layer modules, making it trivial to swap mock JSON responses for live FastAPI endpoints (`http://127.0.0.1:8000`) during Phase 6 integration.

---

## 2. Component Hierarchy & Page Decomposition

Every narrative section is decomposed into a strict, unidirectional tree of **Server-rendered structural wrappers** and **Client-rendered interactive leaf nodes**.

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│                      SECTION 08: ATTACK COMMAND SIMULATOR                        │
├──────────────────────────────────────────────────────────────────────────────────┤
│                                                                                  │
│   SectionWrapper (Server Container — Lenis Anchor & 100vh Layout)                │
│     ├── BackgroundGrid (Server Static — Asymmetric 12-Column Layout)             │
│     ├── RadialSpotlight (Server Static — Deep Cyan Ambient Lighting)             │
│     └── SimulatorContainer (Client — Zustand Simulation Controller)              │
│           ├── SimulationHeader (Client — Active Attack Status Pill & Latency)    │
│           ├── CommandDeck (Client — Tactile Glass Toggle Buttons)                │
│           │     ├── AttackButton [DDoS] (Client — anime.js Shockwave Emitter)    │
│           │     ├── AttackButton [PortScan] (Client)                             │
│           │     ├── AttackButton [Botnet] (Client)                               │
│           │     └── AttackButton [WebAttack] (Client)                            │
│           ├── LiveSynchronizer (Client — React Query Invalidators)               │
│           └── EmpiricalValidationDrawer (Client — Slide-up Accuracy Modal)       │
│                                                                                  │
└──────────────────────────────────────────────────────────────────────────────────┘
```

### 2.1 Exhaustive Hierarchy Breakdown Across 11 Keynote Acts

1. **Section 01: Hero (Orbital Sentinel)**
   * `HeroWrapper` → `OrbitalGlobeCanvas` (`ThreeGlobe`, `ContinentalFiberArcs`, `AtmosphereShader`) + `HeroTypography` (`MainHeadline`, `SubHeadline`, `TelemetryTicker`) + `HeroCTA` (`ScrollTriggerButton`, `InstallModalButton`).
2. **Section 02: The SOC Crisis (Data Flood)**
   * `CrisisWrapper` → `ParticleFloodEngine` (`WebGLInstancedParticles`, `RedAnomalyEmitter`) + `AlertFatigueOverlay` (`LegacyAlertBox`, `ErrorSoundPulse`) + `ContainmentBeam` (`SVGHorizontalLaser`, `DataAligner`).
3. **Section 03: The Intelligence Pipeline**
   * `PipelineWrapper` → `ArchitectureDiagram` (`FlowIngressNode`, `FastApiNode`, `PreprocessorNode`, `XgbClassifierNode`, `ShapExplainerNode`, `ProphetNode`, `DashboardNode`) + `SvgDataBeadPipes` + `ModuleTooltipDrawer`.
4. **Section 04: Real-Time Threat Detection**
   * `ThreatFeedWrapper` → `TelemetryHeader` (`TPSMeter`, `LatencySparkline`, `ThreatCounter`) + `ReactiveThreatGrid` (`ThreatRowItem` → `SeverityBadge`, `ClassPill`, `ConfidenceScore`, `ExpandChevron`) + `InlineShapPreview`.
5. **Section 05: Explainable AI (SHAP Studio)**
   * `ShapStudioWrapper` → `ShapHeader` (`NarrativeTitle`, `SampleSelectorPill`) + `D3WaterfallCanvas` (`BaseValueBar`, `FeatureContributionBar`, `MagnitudeLabel`) + `NaturalLanguageRationaleBox` (`TypewriterText`, `ConfidenceBadge`).
6. **Section 06: Traffic Forecasting (Prophet Horizon)**
   * `ForecastWrapper` → `ForecastHeader` (`HorizonTitle`, `GranularityToggle`) + `PlotlyLineChart` (`HistoricalLine`, `ProphetYhatLine`, `ConfidenceBand`, `CapacityThreshold`) + `SaturationAlertBadge`.
7. **Section 07: 3D Enterprise Topology**
   * `TopologyWrapper` → `ForceGraphCanvas` (`RouterNode`, `FirewallNode`, `ServerNode`, `EndpointNode`, `PacketEdge`) + `TopologyHUD` (`NodeMetadataPanel`, `AttackVectorHighlight`).
8. **Section 08: Live Attack Simulator**
   * `SimulatorWrapper` → `CommandDeck` (`AttackToggleGroup` → `TactileButton`) + `SimulationStatusHeader` + `SynchronizedTelemetryFeedback`.
9. **Section 09: Empirical Model Governance**
   * `GovernanceWrapper` → `ConfusionMatrixHeatmap` (`TrueClassColumn`, `PredictedClassRow`, `CellCountBadge`) + `PerformanceGaugeRow` (`PrecisionGauge`, `RecallGauge`, `MacroF1Gauge`) + `ClassWeightSchematic`.
10. **Section 10: The Strategic Advantage**
    * `TimelineWrapper` → `HorizontalProgressTrack` (`MilestoneNode1` to `MilestoneNode5`) + `ExecutiveCardDrawer` (`ROIHeadline`, `LocalPrivacyBadge`).
11. **Section 11: Enterprise Immunity (Finale)**
    * `ImmunityWrapper` → `EmeraldAuroraBackground` + `ImmunityTopologyGrid` + `FinalNarrativeFrame` + `DualEnterpriseCTA` (`TerminalInstallModal`, `KeynoteContactDrawer`).

---

## 3. Reusable Component Library (Atomic UI Specification)

All reusable components adhere to the **Dark Glassmorphic Design System** (`#020617` canvas, `1px rgba(79, 172, 254, 0.15)` specular borders, and `backdrop-blur-xl`).

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│                           REUSABLE COMPONENT SPEC SHEET                          │
├──────────────────┬─────────────────────────────────┬─────────────────────────────┤
│ COMPONENT NAME   │ PRIMARY PURPOSE                 │ KEY PROPS & VARIANTS        │
├──────────────────┼─────────────────────────────────┼─────────────────────────────┤
│ GlassCard        │ Core translucent container      │ variant: default | elevated │
│                  │ for all analytical panels.      │ border: specular | cyan     │
│ ThreatBadge      │ Semantic attack family pill.    │ family: ThreatFamily enum   │
│                  │                                 │ pulse: boolean              │
│ AnimatedCounter  │ Hardware-accelerated numeric    │ value: number | duration: ms│
│                  │ KPI counting via anime.js.      │ decimals: number            │
│ TacticalButton   │ Tactile injection CTA with      │ state: default | active     │
│                  │ spring physics & SVG shockwaves.│ glow: cyan | red | emerald  │
│ SectionWrapper   │ 100vh-250vh structural Lenis    │ id: string | background:    │
│                  │ scroll container.               │ slate | navy | aurora       │
│ NoiseLayer       │ Film-grain texture overlay      │ opacity: number             │
│                  │ preventing OLED banding.        │ blendMode: string           │
│ StatusBadge      │ Uptime & API readiness beacon.  │ status: healthy | degraded  │
└──────────────────┴─────────────────────────────────┴─────────────────────────────┘
```

### 3.1 `GlassCard`
* **Purpose:** The fundamental building block of NetSentry AI. Provides optical depth, frosted background blur, and simulated overhead specular studio lighting.
* **Props:** `children`, `className`, `variant: "default" | "elevated" | "interactive"`, `border: "specular" | "cyan" | "threat-red"`, `hoverEffect: boolean`.
* **Variants:**
  * `default`: `bg-slate-800/40 backdrop-blur-xl border border-sky-400/15 shadow-2xl`.
  * `elevated`: `bg-slate-800/65 backdrop-blur-2xl border border-sky-400/30 shadow-[0_20px_50px_rgba(0,0,0,0.6)]`.
  * `interactive`: Adds spring hover elevation (`translate-y: -4px`) and intensified cyan outer glow.

### 3.2 `ThreatBadge`
* **Purpose:** Instant semantic threat categorization across tables, topology nodes, and SHAP headers.
* **Props:** `family: ThreatFamily`, `size: "sm" | "md" | "lg"`, `showDot: boolean`, `animatedPulse: boolean`.
* **Color Mapping (Strict Config):**
  * `Benign`: Emerald border & text (`#10b981`), emerald background (`rgba(16, 185, 129, 0.15)`).
  * `DDoS`: Critical Red border & text (`#ef4444`), red background (`rgba(239, 68, 68, 0.20)`).
  * `PortScan`: Amber (`#f59e0b`).
  * `Botnet`: Neon Pink (`#ec4899`).
  * `Web Attack`: Violet (`#8b5cf6`).

### 3.3 `AnimatedCounter`
* **Purpose:** Renders live telemetry counts (TPS, Total Flows, F1-Score percentages) without React re-render thrashing by animating DOM text nodes directly via anime.js.
* **Props:** `value: number`, `duration: number (default 1000ms)`, `prefix: string`, `suffix: string`, `decimals: number`.
* **Usage:** Used inside `Section 04` header (`14,280 flows/s`) and `Section 09` gauges (`99.4% Precision`).

### 3.4 `TactileButton`
* **Purpose:** High-impact CTA and simulation command toggle. Features 3D button depression physics and SVG radial shockwave emission on press.
* **Props:** `label: string`, `onClick: () => void`, `active: boolean`, `variant: "cyan" | "danger" | "success"`, `loading: boolean`.

---

## 4. State Management Architecture (Zustand, Query, Context)

We reject monolithic global state trees. State is rigorously partitioned by volatility, serialization needs, and network lifecycle.

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│                         STATE MANAGEMENT RESPONSIBILITY                          │
├─────────────────────┬───────────────────────────┬────────────────────────────────┤
│ STATE CATEGORY      │ ENGINE / LIBRARY          │ PRIMARY EXAMPLES               │
├─────────────────────┼───────────────────────────┼────────────────────────────────┤
│ Simulation Command  │ Zustand Client Store      │ activeAttack, mode, rate       │
│ UI Preferences      │ Zustand Client Store      │ audioEnabled, activeSection    │
│ API Server State    │ TanStack React Query      │ /predict/recent, /forecast     │
│ Lenis Scroll Progress│ React Context            │ scrollY, velocity, direction   │
│ Theme / Tokens      │ React Context             │ colorMode, reducedMotion       │
│ Row Inspection      │ React Local State (useState)│ expandedRowId, activeTooltip │
└─────────────────────┴───────────────────────────┴────────────────────────────────┘
```

### 4.1 Zustand Global Client Stores (`stores/`)
* **`useSimulationStore` (`stores/simulation.store.ts`):**
  * **State:** `activeAttackType: ThreatFamily | null`, `simulationMode: "random" | "attack" | "stream"`, `flowsPerSecond: number`, `isSimulating: boolean`, `injectedFlowCount: number`.
  * **Why Zustand:** The attack simulator button in Section 08 must instantly update Section 04 (Threat Feed), Section 05 (SHAP Studio), Section 06 (Prophet Forecast), and Section 07 (3D Topology) without prop-drilling across 11 page sections.
* **`useUiStore` (`stores/ui.store.ts`):**
  * **State:** `audioEffectsEnabled: boolean`, `activeSectionIndex: number`, `terminalModalOpen: boolean`.

### 4.2 TanStack React Query (`lib/react-query/`)
* **Why React Query:** Used exclusively for asynchronous server state from the FastAPI backend (`http://127.0.0.1:8000`).
* **Query Keys & Strategies:**
  * `['threats', 'recent', limit]`: Polled every 3,000 ms (`refetchInterval: 3000`) when simulation mode is active.
  * `['forecast', granularity, horizon]`: Stale time set to 60,000 ms (`staleTime: 60000`) since Prophet predictions update on 5-minute bins.
  * `['metrics', 'performance']`: Cached indefinitely (`staleTime: Infinity`) unless manually refreshed.

### 4.3 React Context (`contexts/`)
* **`LenisScrollContext`:** Broadcasts `scrollY`, scroll velocity, and scroll direction to visualizers that need to synchronize camera angles without triggering global re-renders.
* **`ThemeTokensContext`:** Serves design token definitions and reduced-motion user preferences.

---

## 5. Animation Architecture & Engine Synchronization

To satisfy the requirement for **cinematic Apple-grade storytelling without Framer Motion overuse**, we establish a strict division of labor across animation engines.

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│                         ANIMATION ENGINE HIERARCHY                               │
├──────────────────────────────────────────────────────────────────────────────────┤
│                                                                                  │
│   LENIS SCROLL CONTROLLER (Smooth 60 FPS Scroll Velocity & Progress Emitter)     │
│          │                                                                       │
│          ├──► [ anime.js Timelines ]  ──► Complex multi-step narrative sequences │
│          ├──► [ Three.js Camera ]     ──► Orbital globe & topology zoom/tilt    │
│          ├──► [ D3.js Transitions ]   ──► SHAP Waterfall bar physics            │
│          └──► [ CSS / Tailwind ]      ──► GPU Hover states & specular glows     │
│                                                                                  │
└──────────────────────────────────────────────────────────────────────────────────┘
```

### 5.1 Engine Selection Matrix
* **anime.js (`animations/anime/`):** The primary engine for scroll-linked narrative orchestration. Used for sequential timeline animations: e.g., the Section 02 particle containment laser beam, Section 04 table row entrance cascades, and Section 08 radial shockwaves.
* **Framer Motion (`animations/framer/`):** Restricted strictly to UI layout animations (`layoutId` transitions), modal entrances, and expandable table row height transitions where React component lifecycle binding is mandatory.
* **Three.js (`animations/three/`):** Handles 3D camera interpolation, orbital globe rotation, and force-directed graph node breathing physics using `requestAnimationFrame` loops.
* **D3.js Transitions (`visualizations/d3/`):** Controls the cubic-bezier spring physics of SHAP waterfall bars and confusion matrix opacity transitions.
* **CSS / Tailwind (`styles/`):** Handles 100% of hover state color shifts, specular border highlights, and ambient cyan glow pulse loops using CSS hardware-accelerated transforms.

### 5.2 Synchronization Strategy
* All anime.js timelines and Three.js camera paths subscribe to a single **Lenis Scroll Progress Hook** (`useScrollProgress(sectionId)`). As the user scrolls from 0.0 to 1.0 within a narrative section, the normalized progress float directly drives the `timeline.seek(progress * timeline.duration)` method, guaranteeing zero layout shift and frame-locked visual storytelling.

---

## 6. Visualization Architecture (Modular Visualizers)

Every visualization is engineered as an **independent, reusable, configurable React component** that accepts a standardized data schema prop and handles its own responsive resizing.

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│                       MODULAR VISUALIZER ANATOMY: SHAP STUDIO                    │
├──────────────────────────────────────────────────────────────────────────────────┤
│                                                                                  │
│   <ShapWaterfallCanvas                                                           │
│      attribution={currentShapData}    // Schema-validated SHAP vector            │
│      maxFeatures={5}                  // Configurable top-K display              │
│      animated={true}                  // Spring physics toggle                   │
│      onBarHover={(feature) => ...}    // Callback for natural-language box       │
│   />                                                                             │
│                                                                                  │
└──────────────────────────────────────────────────────────────────────────────────┘
```

### 6.1 `ShapWaterfallCanvas` (Section 05)
* **Rendering Engine:** Pure D3.js SVG rendering with responsive `viewBox` scaling.
* **Configurable Props:** `attribution: ShapExplanationSchema`, `maxFeatures: number (default 5)`, `showBaseValue: boolean`, `animated: boolean`.
* **Behavior:** Automatically sorts features by absolute Shapley magnitude $| \phi_i |$. Positive contributions render in critical red (`#ef4444`) pointing right; negative contributions render in benign emerald (`#10b981`) pointing left.

### 6.2 `ProphetForecastChart` (Section 06)
* **Rendering Engine:** `react-plotly.js` WebGL line chart.
* **Configurable Props:** `data: ProphetForecastSchema`, `horizonPeriods: number (default 60)`, `showConfidenceInterval: boolean`, `saturationThreshold: number`.
* **Behavior:** Uses WebGL array buffers to render 120 historical bins and 60 predicted bins at 60 FPS. Automatically draws a translucent 95% confidence interval area (`yhat_upper` minus `yhat_lower`) and triggers a red threshold line alert if crossed.

### 6.3 `EnterpriseTopology3D` (Section 07)
* **Rendering Engine:** `react-force-graph-3d` (Three.js / React Three Fiber).
* **Configurable Props:** `topology: TopologySchema`, `activeAttackVector: ThreatFamily | null`, `onNodeClick: (nodeId: string) => void`.
* **Behavior:** Renders physical routers, firewalls, servers, and endpoints in 3D isometric space. When `activeAttackVector` is non-null, the edge path between the attacker node and target server glows red, and particle velocity increases 10x.

### 6.4 `EmpiricalConfusionMatrix` (Section 09)
* **Rendering Engine:** Custom CSS Grid Heatmap with D3 chromatic color mapping.
* **Configurable Props:** `matrix: number[8][8]`, `labels: ThreatFamily[]`, `normalize: boolean`.
* **Behavior:** Maps diagonal cells to green opacity (`#10b981`) and off-diagonal cells to amber warning opacity (`#f59e0b`). Clicking any cell opens a detailed drill-down modal showing misclassified PCAP filenames.

---

## 7. Data Architecture & JSON Domain Schemas

To enable concurrent development without waiting for live FastAPI endpoints, we define the exact structural JSON schemas used across all visualizers and mock telemetry services.

### 7.1 Ingress Threat Event Schema (`ThreatEventSchema`)
```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "IngressThreatEvent",
  "type": "object",
  "required": ["flow_id", "timestamp", "source_ip", "destination_ip", "protocol", "predicted_class", "confidence", "severity", "shap_explanation"],
  "properties": {
    "flow_id": { "type": "string", "format": "uuid" },
    "timestamp": { "type": "string", "format": "date-time" },
    "source_ip": { "type": "string", "pattern": "^(?:[0-9]{1,3}\\.){3}[0-9]{1,3}$" },
    "destination_ip": { "type": "string" },
    "protocol": { "type": "string", "enum": ["TCP", "UDP", "ICMP"] },
    "predicted_class": {
      "type": "string",
      "enum": ["Benign", "DDoS", "PortScan", "DoS", "Brute Force", "Botnet", "Web Attack", "Other"]
    },
    "confidence": { "type": "number", "minimum": 0.0, "maximum": 1.0 },
    "severity": { "type": "string", "enum": ["CRITICAL", "HIGH", "MEDIUM", "LOW"] },
    "shap_explanation": {
      "type": "object",
      "required": ["base_value", "top_features", "natural_language"],
      "properties": {
        "base_value": { "type": "number" },
        "top_features": {
          "type": "array",
          "items": {
            "type": "object",
            "required": ["feature_name", "feature_value", "shap_value", "direction"],
            "properties": {
              "feature_name": { "type": "string" },
              "feature_value": { "type": "number" },
              "shap_value": { "type": "number" },
              "direction": { "type": "string", "enum": ["attack", "benign"] }
            }
          }
        },
        "natural_language": { "type": "string" }
      }
    }
  }
}
```

### 7.2 Prophet Forecasting Horizon Schema (`ProphetForecastSchema`)
```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "ProphetForecastResponse",
  "type": "object",
  "required": ["granularity", "horizon_periods", "data_points", "saturation_alert"],
  "properties": {
    "granularity": { "type": "string", "enum": ["5min", "15min", "1h"] },
    "horizon_periods": { "type": "integer", "default": 60 },
    "data_points": {
      "type": "array",
      "items": {
        "type": "object",
        "required": ["ds", "y", "yhat", "yhat_lower", "yhat_upper", "is_future"],
        "properties": {
          "ds": { "type": "string", "format": "date-time" },
          "y": { "type": ["number", "null"] },
          "yhat": { "type": "number" },
          "yhat_lower": { "type": "number" },
          "yhat_upper": { "type": "number" },
          "is_future": { "type": "boolean" }
        }
      }
    },
    "saturation_alert": {
      "type": "object",
      "required": ["triggered", "expected_timestamp", "capacity_threshold"],
      "properties": {
        "triggered": { "type": "boolean" },
        "expected_timestamp": { "type": ["string", "null"] },
        "capacity_threshold": { "type": "number" }
      }
    }
  }
}
```

### 7.3 3D Enterprise Topology Schema (`TopologySchema`)
```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "EnterpriseTopologyGraph",
  "type": "object",
  "required": ["nodes", "links"],
  "properties": {
    "nodes": {
      "type": "array",
      "items": {
        "type": "object",
        "required": ["id", "label", "category", "ip", "status"],
        "properties": {
          "id": { "type": "string" },
          "label": { "type": "string" },
          "category": { "type": "string", "enum": ["ROUTER", "FIREWALL", "SERVER", "DATABASE", "CLIENT"] },
          "ip": { "type": "string" },
          "status": { "type": "string", "enum": ["BENIGN", "UNDER_ATTACK", "OFFLINE"] }
        }
      }
    },
    "links": {
      "type": "array",
      "items": {
        "type": "object",
        "required": ["source", "target", "bandwidth_gbps", "is_attack_path"],
        "properties": {
          "source": { "type": "string" },
          "target": { "type": "string" },
          "bandwidth_gbps": { "type": "number" },
          "is_attack_path": { "type": "boolean" }
        }
      }
    }
  }
}
```

---

## 8. Backend Integration Plan (FastAPI Connectivity)

The frontend is architected to seamlessly transition from local JSON mocks to the production FastAPI backend (`netsentry.api.main:app`) via a centralized Axios/fetch service layer.

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│                           FASTAPI INTEGRATION ARCHITECTURE                       │
├──────────────────────────────────────────────────────────────────────────────────┤
│                                                                                  │
│   [ React Component ]                                                            │
│          │                                                                       │
│          ▼  (useQuery / useMutation)                                             │
│   [ TanStack React Query Layer ]                                                 │
│          │                                                                       │
│          ▼  (predict.service.ts / forecast.service.ts)                           │
│   [ Axios HTTP Client ] ──(ENV Toggle: USE_MOCK_API=false)──► [ FastAPI :8000 ]  │
│          │                                                        │              │
│          └──(Fallback on Network Error 503/404)───────────────────┘              │
│               │                                                                  │
│               ▼                                                                  │
│   [ Local JSON Mock Telemetry Engine (mock-telemetry.ts) ]                       │
│                                                                                  │
└──────────────────────────────────────────────────────────────────────────────────┘
```

### 8.1 API Consumer Mapping
* **`POST /predict/batch`**: Consumed by Section 04 (Threat Feed) and Section 05 (SHAP Studio) when the user activates an attack injection button in Section 08.
* **`GET /predict/recent`**: Polled every 3,000 ms (`refetchInterval: 3000`) by Section 04 to populate the live rotating threat table.
* **`GET /forecast`**: Consumed by Section 06 (Prophet Horizon) to fetch 5-minute binned projections.
* **`GET /health`**: Consumed by the top navigation `StatusBadge` to display `API Connected (127.0.0.1:8000)` or `Mock Engine Active`.

### 8.2 Caching, Fallbacks & Offline Resilience
* **Optimistic UI Updates:** When an analyst clicks `[ Inject DDoS ]` in Section 08, Zustand immediately sets `isSimulating = true` and injects synthetic DDoS rows into React Query's cache before the `POST /predict/batch` network response returns.
* **Automatic Graceful Degradation:** If the FastAPI backend is offline or models are not yet trained (`FileNotFoundError` returning HTTP 503), the Axios interceptor catches the error and silently routes requests to `mock-telemetry.ts`, displaying an amber status tooltip: `Offline Demo Mode — Consuming CICIDS2017 Pre-Computed Telemetry`.

---

## 9. Performance & Optimization Architecture

A keynote experience containing 3D globes, 10,000 WebGL particles, force-directed graphs, and D3 SVG waterfall plots will cause severe frame drops if unoptimized. We implement a rigorous performance engineering plan.

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│                         PERFORMANCE OPTIMIZATION FUNNEL                          │
├──────────────────────────────────────────────────────────────────────────────────┤
│                                                                                  │
│   NEXT.JS 15 SERVER COMPONENTS  ──► Sections 01-11 structural wrappers & text    │
│   DYNAMIC IMPORTS (next/dynamic)──► WebGL / Three.js canvases loaded on scroll   │
│   WEBGL ARRAY BUFFERS           ──► Plotly & Particle flood render at 60 FPS    │
│   OFFSCREEN CANVAS              ──► D3 SHAP & Matrix render in Worker thread     │
│   CSS WILL-CHANGE               ──► Strictly applied to active hover panels      │
│                                                                                  │
└──────────────────────────────────────────────────────────────────────────────────┘
```

### 9.1 Next.js 15 Server vs. Client Boundary Strategy
* **Server Components (Default):** All 11 narrative section wrappers (`SectionWrapper`), typography headlines, background grid SVGs, and static marketing copy are React Server Components (RSCs), emitting zero JavaScript to the browser bundle.
* **Client Components (`"use client"`):** Strictly leaf nodes that require DOM event handlers or WebGL rendering: e.g., `01-HeroGlobe.tsx`, `04-LiveThreatFeed.tsx`, and `08-AttackSimulator.tsx`.

### 9.2 Bundle Splitting & Dynamic Imports
* Heavy visualization libraries (`three`, `react-force-graph-3d`, `react-plotly.js`, `d3`) are **never** bundled in the main chunk. They are imported via `next/dynamic` with SSR disabled and enveloped in Suspense loading skeletons:
  ```tsx
  const ForceTopologyCanvas = dynamic(
    () => import("@/visualizations/three/ForceTopologyCanvas"),
    { ssr: false, loading: () => <TopologySkeletonLoader /> }
  );
  ```

### 9.3 GPU & Canvas Optimizations
* **WebGL Instancing:** Section 02 particle floods render 10,000 particles using a single `THREE.InstancedMesh` draw call, avoiding CPU scene-graph traversal.
* **Lenis Frame-Locking:** Smooth scrolling is synchronized directly with Three.js `useFrame` renderers, preventing double-tick animation stuttering.
* **CSS Hardware Acceleration:** Interactive glassmorphic panels apply `translate3d(0, 0, 0)` and `will-change: transform` only during hover states, releasing GPU memory when idle.

---

## 10. Responsive & Adaptive Layout Architecture

The keynote experience is designed to adapt fluidly from Ultra-Wide SOC command monitors down to mobile devices without breaking narrative continuity.

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│                      RESPONSIVE VIEWPORT ADAPTATION STRATEGY                     │
├──────────────────┬─────────────────────────────────┬─────────────────────────────┤
│ BREAKPOINT       │ WIDTH RANGE                     │ LAYOUT ADAPTATION           │
├──────────────────┼─────────────────────────────────┼─────────────────────────────┤
│ Ultra-Wide SOC   │ >= 1920px (3xl / 4xl)           │ 12-Column Asymmetric Grid;  │
│                  │                                 │ Full 3D Globe & Topo active.│
│ Desktop / Laptop │ 1024px – 1919px (lg / xl / 2xl) │ Standard 1440px Keynote     │
│                  │                                 │ Container; all features live│
│ Tablet (Portrait)│ 768px – 1023px (md)             │ Stacked 1-Column Editorial; │
│                  │                                 │ Topo switches to 2D Canvas. │
│ Mobile Device    │ < 768px (sm / xs)               │ Reduced WebGL Particle      │
│                  │                                 │ count (1,000); SVG charts.  │
└──────────────────┴─────────────────────────────────┴─────────────────────────────┘
```

* **Ultra-Wide (`>=1920px`):** Max container expands to `1600px`. Visualization viewports scale horizontally while narrative typography blocks maintain optimal reading line lengths (65–80 characters).
* **Tablet (`768px–1023px`):** Side-by-side narrative blocks (e.g., Section 05 SHAP text on left, D3 waterfall on right) collapse into vertically stacked 1-column layouts. The 3D Force Graph switches from Three.js WebGL to a lightweight 2D HTML5 Canvas renderer.
* **Mobile (`<768px`):** Heavy WebGL particle counts are reduced from 10,000 to 1,000. Three.js orbital globe is replaced by a pre-rendered SVG animated globe. Interactive simulator toggle buttons stack into a full-width tactile bottom drawer.

---

## 11. Accessibility (a11y) & Inclusive Design Plan

An enterprise security platform must be accessible to all analysts, regardless of physical or visual impairment.

* **Keyboard Navigation & Focus Traps:** All interactive table rows, simulation toggle buttons, and SHAP feature bars are fully reachable via `Tab` / `Shift+Tab`. Focus states render a high-contrast `2px solid #4facfe` outline with `2px` offset.
* **Reduced Motion Compliance (`prefers-reduced-motion: reduce`):**
  * When a user has reduced motion enabled in their OS, Lenis smooth scrolling is automatically disabled in favor of native jump scrolling.
  * Orbital globe rotation, 3D particle floods, and anime.js shockwaves are paused. Charts render directly in their completed state without spring entrances.
* **WCAG AA Color Contrast:** Semantic threat colors are tuned for dark backgrounds: e.g., Critical Red (`#ef4444`) on Slate 950 (`#020617`) exceeds a **5.2:1 contrast ratio**.
* **ARIA & Screen Reader Alternatives:** Every WebGL and D3 canvas is paired with an invisible, screen-reader-accessible HTML table (`<table className="sr-only">`) containing identical threat telemetry and SHAP feature attributions.

---

## 12. Design System Token Implementation Blueprint

To enforce design consistency across 20 engineers, all spacing, typography, colors, and shadows from Section 10 of `DESIGN_BLUEPRINT.md` are exported via a single TypeScript token authority and Tailwind plugin.

```typescript
// src/tokens/design-system.ts — Absolute Authority for UI Primitives
export const NetSentryTokens = {
  colors: {
    canvas: { default: "#020617", elevated: "#08111f", subtle: "#0f172a" },
    surface: { card: "rgba(30, 41, 59, 0.45)", hover: "rgba(30, 41, 59, 0.70)" },
    border: { default: "rgba(79, 172, 254, 0.15)", hover: "rgba(79, 172, 254, 0.40)" },
    threat: {
      benign: "#10b981",
      ddos: "#ef4444",
      portscan: "#f59e0b",
      dos: "#f97316",
      brute_force: "#a855f7",
      botnet: "#ec4899",
      web_attack: "#8b5cf6",
      other: "#64748b",
    },
  },
  blur: { glass: "24px", subtle: "12px" },
  shadow: {
    panel: "0 20px 50px rgba(0, 0, 0, 0.55), 0 0 20px rgba(79, 172, 254, 0.08)",
    threatRed: "0 0 35px rgba(239, 68, 68, 0.45)",
  },
} as const;
```

---

## 13. Development Roadmap (8-Milestone Engineering Plan)

The frontend engineering roadmap is partitioned into 8 sequential milestones, designed for parallel execution by frontend teams.

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│                         8-MILESTONE ENGINEERING ROADMAP                          │
├─────┬─────────────────────────────────┬──────────────────────────────────────────┤
│ MS  │ MILESTONE TITLE                 │ CORE DELIVERABLES & VERIFICATION         │
├─────┼─────────────────────────────────┼──────────────────────────────────────────┤
│  01 │ Next.js 15 Foundation           │ App Router scaffolding, Tailwind tokens, │
│     │                                 │ TypeScript schemas, Lenis scroll setup.  │
│  02 │ Structural Keynote Layouts      │ The 11 SectionWrappers, responsive 12-   │
│     │                                 │ col grid, editorial typography headers.  │
│  03 │ Animation & Motion Engine       │ anime.js scroll hooks, Framer Motion UI  │
│     │                                 │ variants, Three.js camera controllers.   │
│  04 │ Core Data Visualizers           │ D3 SHAP Waterfall, Plotly Prophet chart, │
│     │                                 │ Three.js 3D Force-Directed Graph canvas. │
│  05 │ Interactive Storytelling Acts   │ Sections 01-11 assembly, Live Threat Feed│
│     │                                 │ table, Attack Simulator Command Deck.    │
│  06 │ FastAPI Backend Integration     │ Axios service layer, React Query hooks,  │
│     │                                 │ live /predict/batch & /forecast polling. │
│  07 │ Performance & GPU Optimization  │ Dynamic imports, Suspense boundaries,    │
│     │                                 │ WebGL instancing, bundle pruning (<200kB)│
│  08 │ Production Polish & Quality     │ WCAG AA accessibility audit, responsive  │
│     │                                 │ tablet/mobile QA, end-to-end Cypress test│
└─────┴─────────────────────────────────┴──────────────────────────────────────────┘
```

### Milestone 1: Next.js 15 Foundation & Design System Scaffolding (Week 1)
* **Deliverables:** Initialize Next.js 15 repository in `frontend/`, configure `tailwind.config.ts` with `NetSentryTokens`, implement `layout.tsx` with Lenis smooth scrolling, and export domain JSON schemas (`types/`).

### Milestone 2: Structural Keynote Layouts & Typography (Week 2)
* **Deliverables:** Create the 11 `SectionWrapper` containers (`components/narrative/`), implement asymmetric 12-column keynote grids, and build reusable atomic primitives (`GlassCard`, `ThreatBadge`, `TactileButton`).

### Milestone 3: Animation & Timeline Engine (Week 3)
* **Deliverables:** Build `anime-orchestrator.ts` scroll-linked hooks, implement Section 02 particle containment laser beam, and set up Three.js camera lerp curves.

### Milestone 4: Modular Visualization Studio (Week 4)
* **Deliverables:** Implement standalone visualization renderers: `ShapWaterfallCanvas` (D3.js), `ProphetForecastChart` (Plotly WebGL), and `EnterpriseTopology3D` (`react-force-graph-3d`).

### Milestone 5: Interactive Storytelling & Command Deck (Week 5)
* **Deliverables:** Assemble Sections 01–11 in `page.tsx`. Connect Section 08 (`AttackSimulator`) buttons to Zustand store so that simulated attacks trigger real-time updates across SHAP, Threat Feed, and Topology.

### Milestone 6: FastAPI Backend Integration & Resilience (Week 6)
* **Deliverables:** Implement `services/` REST layer, integrate TanStack Query hooks, connect to local FastAPI server (`http://127.0.0.1:8000`), and implement graceful offline fallback to `mock-telemetry.ts`.

### Milestone 7: Performance, GPU & Bundle Optimization (Week 7)
* **Deliverables:** Implement `next/dynamic` code splitting, configure Suspense skeletons, optimize WebGL instancing for 10,000 particles, and achieve <200 kB initial JavaScript gzipped payload.

### Milestone 8: Production Polish, a11y & Quality Assurance (Week 8)
* **Deliverables:** Conduct full WCAG AA accessibility audit (screen reader tables, keyboard traps, reduced-motion bypass), perform multi-viewport QA, and execute Cypress/Playwright integration tests.

---

## 14. Enterprise Engineering Standards & Conventions

To enforce codebase consistency across 20 frontend engineers, all PRs must conform to the following strict conventions:

* **File & Folder Naming:**
  * Component files: PascalCase (`ShapWaterfallCanvas.tsx`, `HeroGlobe.tsx`).
  * Hooks: camelCase prefixed with `use` (`useScrollProgress.ts`, `useSimulationStore.ts`).
  * Services & Utilities: kebab-case with suffix (`predict.service.ts`, `telemetry-helpers.ts`).
  * Folders: kebab-case (`components/narrative/05-shap-studio/`).
* **Import Strategy (Absolute Aliases):**
  * Relative imports (`../../components/ui/GlassCard`) are **strictly prohibited**.
  * Use configured path aliases: `@/components/ui/GlassCard`, `@/tokens/design-system`, `@/services/predict.service`.
* **Barrel Exports:** Every component directory must include an `index.ts` barrel export file to maintain clean import statements.
* **Type Organization:**
  * Component prop interfaces must be defined in the same file as the component and exported as `ComponentNameProps`.
  * Domain data schemas (Threats, SHAP, Prophet) must reside in `src/types/index.ts`.
  * Use `readonly` properties and `as const` assertions for static taxonomies to prevent accidental runtime mutations.
* **Testing & Quality Gates:**
  * Unit tests (Vitest / React Testing Library) required for all utility mathematical functions and D3 scale transformers.
  * End-to-end tests (Playwright) required for Section 08 interactive simulation workflows and FastAPI fallback routing.
  * Linter & Formatter: Strict ESLint Next.js configuration paired with Prettier and Husky pre-commit git hooks.

---

## 15. Architectural Summary & Verification Table

| Architectural Pillar | Specification Reference | Primary Technology / Engine | Core Engineering Rationale & Enterprise Trade-Off |
| :--- | :--- | :--- | :--- |
| **Directory Architecture**| Section 1 | Next.js 15 App Router | Feature-first folder structure (`components/narrative/01` to `11`) prevents component pollution and git merge collisions. |
| **Component Hierarchy** | Section 2 | React 19 / Server Components | Structural wrappers render as Server Components (zero JS); interactive visualizers load as Client leaf nodes. |
| **Component Library** | Section 3 | Tailwind CSS / Glassmorphism| Reusable atomic primitives (`GlassCard`, `ThreatBadge`, `TactileButton`) enforce 1px cyan specular studio borders. |
| **State Management** | Section 4 | Zustand + TanStack Query | Partitioned state: Zustand for multi-section simulation commands; React Query for FastAPI polling and cache invalidation. |
| **Animation Engine** | Section 5 | Lenis + anime.js + Three.js | Lenis scroll progress float drives anime.js timelines and Three.js camera lerps, ensuring zero layout shifts at 60 FPS. |
| **Visualizer Modules** | Section 6 | D3.js + Plotly + Three.js | Visualization engines are isolated into standalone dynamic components, preventing bundle entanglement. |
| **Data Domain Schemas** | Section 7 | JSON Draft-07 / TypeScript | Strict schemas (`IngressThreatEvent`, `ProphetForecastResponse`, `TopologyGraph`) decouple UI dev from API status. |
| **Backend Integration** | Section 8 | Axios + FastAPI + Mock API | Service layer automatically falls back to `mock-telemetry.ts` if FastAPI (`http://127.0.0.1:8000`) returns 503/offline. |
| **Performance Plan** | Section 9 | `next/dynamic` + WebGL | SSR disabled for Three/D3/Plotly; instanced WebGL particles render 10k flows without CPU scene-graph traversal. |
| **Responsive Layout** | Section 10 | 12-Column Keynote Grid | Adapts from 1600px ultra-wide SOC displays down to mobile (where 3D Three.js topology switches to lightweight 2D canvas). |
| **Accessibility Plan** | Section 11 | WCAG AA / ARIA / a11y | `prefers-reduced-motion` bypasses WebGL/anime loops; invisible screen-reader HTML tables mirror all canvas telemetry. |
| **Design Tokens** | Section 12 | `NetSentryTokens` TS Authority| Configured in `tailwind.config.ts`, mapping 8 CICIDS2017 attack families to semantic HEX/HSL colors and blur values. |
| **Roadmap Milestones** | Section 13 | 8-Milestone Agile Delivery | Sequential parallel tracks (Foundation → Keynote Acts → Visualizers → Simulation → FastAPI → Performance → Production). |
| **Engineering Standards** | Section 14 | ESLint + Vitest + Playwright| Enforces absolute `@/` imports, PascalCase component naming, strict TypeScript immutability, and pre-commit hooks. |

This specification serves as the authoritative **Principal Engineering Architecture Blueprint** for NetSentry AI, ready for engineering teams to begin Phase 1 Next.js 15 foundation scaffolding.
