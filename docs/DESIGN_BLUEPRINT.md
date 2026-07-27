# NetSentry AI — Enterprise Product Design Blueprint & Interactive Keynote Specification

> **Document Type:** Principal Product Design & Creative Direction Blueprint  
> **Target Audience:** Frontend Engineering Team (20 Engineers), UX Engineers, 3D/Motion Artists  
> **Core Stack Target:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, anime.js, React Three Fiber, D3.js, Plotly, React Force Graph, shadcn/ui, Lenis Scroll  
> **Source of Truth:** NetSentry AI Platform Architecture (XGBoost/LightGBM, SHAP Explainability, Facebook Prophet Forecasting, FastAPI Backend, CICIDS2017/NSL-KDD Taxonomies)

---

## 1. Product Narrative & The Documentary Concept

### 1.1 The Narrative Vision: "The Lifecycle of an Cyber Attack"
Traditional cybersecurity websites are static, feature-driven SaaS brochures that rely on grid cards, checkmarks, and marketing buzzwords. They fail to communicate the *visceral reality* of network defense: that enterprise networks are living, breathing ecosystems constantly bombarded by high-velocity telemetry, where a single unnoticed anomaly can precipitate catastrophic breach.

The NetSentry AI web experience is architected as an **interactive documentary and cinematic keynote**. The user does not "read about features"; instead, they **descend through the lifecycle of a cyber attack**—from global internet traffic down to the packet level, through the moment of AI intrusion detection, deep into game-theoretic causal explainability, forward into time-series forecasting, and culminating in SOC command execution.

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                       THE DOCUMENTARY NARRATIVE ARC                         │
└─────────────────────────────────────────────────────────────────────────────┘
 [Viewport 01: THE GLOBAL SURFACE]     → Curiosity: "Networks Never Sleep."
        │
        ▼  (Scroll: Zoom from Orbital Earth to Sub-Millisecond Packet Streams)
 [Viewport 02: THE SOC CRISIS]         → Suspense: "Millions of flows. Invisible needles."
        │
        ▼  (Scroll: Packet stream turns chaotic; traditional IDS alarms fail)
 [Viewport 03: THE INTELLIGENCE PIPE]  → Revelation: "An autonomous AI engine intervenes."
        │
        ▼  (Scroll: Packets enter live ML pipeline; 8 threat families classified)
 [Viewport 04: LIVE DETECTION FEED]    → Reality Check: "99.2% Confidence. Real-time TPS."
        │
        ▼  (Scroll: Why did the classifier fire? Peeling back the black box)
 [Viewport 05: SHAP CAUSAL STUDIO]     → Intellectual Empowerment: "Exact Shapley values."
        │
        ▼  (Scroll: Looking 60 periods ahead into future network capacity)
 [Viewport 06: PROPHET FORECASTING]    → Proactive Control: "95% confidence bands."
        │
        ▼  (Scroll: Spatial mapping of the blast radius across enterprise assets)
 [Viewport 07: 3D FORCE TOPOLOGY]      → Spatial Mastery: "Routers, servers, firewalls."
        │
        ▼  (Scroll: Giving the user the keys to the simulator)
 [Viewport 08: LIVE ATTACK SIMULATOR]  → Interactive Verification: "Inject DDoS. Watch AI react."
        │
        ▼  (Scroll: Empirical mathematical rigor and model governance)
 [Viewport 09: EMPIRICAL GOVERNANCE]   → Unshakeable Trust: "Macro-F1, confusion matrices."
        │
        ▼  (Scroll: Strategic consolidation of value)
 [Viewport 10: STRATEGIC ADVANTAGE]    → Executive Clarity: "Traffic → AI → Explain → Act."
        │
        ▼  (Scroll: Enterprise immunity restored; green nodes pulse)
 [Viewport 11: ENTERPRISE IMMUNITY]    → Complete Confidence: "Protected. Ready to deploy."
```

### 1.2 The Emotional Journey
* **00% – 15% Scroll (Curiosity & Awe):** The user enters a dark, vast, orbital environment. The visual tone is cinematic, reminiscent of Palantir Gotham or Apple's World Wide Developers Conference intro. A 3D globe rotates slowly under user scroll, with fiber-optic arcs lighting up across continents.
* **15% – 30% Scroll (Suspense & Overwhelm):** As the camera dives *into* an incoming transatlantic data pipeline, the aesthetic shifts from serene global geometry to high-frequency chaos. Millions of luminous particles (packets) race across the screen. Red anomalies flash momentarily and vanish within the benign emerald stream. The emotional state mirrors a SOC analyst during a zero-day flood: *cognitive overload*.
* **30% – 50% Scroll (Revelation & Intellectual Relief):** The NetSentry AI Intelligence Layer appears. The chaotic particle stream is pulled into a pristine, geometric glassmorphic conduit. As flows pass through the XGBoost classifier, they are instantly tagged, categorized, and illuminated. Suspense resolves into clarity.
* **50% – 75% Scroll (Intellectual Empowerment & Deep Trust):** We transition from *what* the AI did to *why* it did it. The user interacts with the SHAP waterfall charts and Prophet forecasting horizon. Instead of trusting a black box, the user sees mathematical proof: exact feature weights and 95% confidence intervals.
* **75% – 100% Scroll (Tactical Mastery & Confidence):** In the interactive simulator and topology studio, the visitor takes command. By pressing "Inject DDoS" or "Inject Botnet", they see the entire ecosystem react harmoniously. The journey concludes in a state of absolute institutional confidence.

---

## 2. Information Architecture & Complete Sitemap

The information architecture consists of **11 sequentially orchestrated narrative sections**. Each section is designed to occupy 100vh to 250vh of scroll distance, utilizing **Lenis smooth scrolling** and **anime.js scroll-linked timelines** to ensure fluid transitions without abrupt page jumps.

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│                             SITEMAP & NARRATIVE HIERARCHY                        │
├─────┬─────────────────────────────────┬──────────────────────────────────────────┤
│ SEC │ SECTION TITLE                   │ CORE ARCHITECTURAL PURPOSE               │
├─────┼─────────────────────────────────┼──────────────────────────────────────────┤
│  01 │ The Global Network Surface      │ Hero: Establish scale, tone, and brand.  │
│  02 │ The SOC Crisis                  │ Problem: Visceral visual overload.       │
│  03 │ The Intelligence Pipeline       │ Solution Overview: Animated architecture.│
│  04 │ Real-Time Threat Detection      │ Detection: Live streaming inference.     │
│  05 │ Explainable AI (SHAP Studio)    │ Transparency: Game-theoretic causality.  │
│  06 │ Traffic Forecasting (Prophet)   │ Prediction: 60-period forward horizon.   │
│  07 │ 3D Enterprise Topology          │ Spatial Context: Blast radius & nodes.   │
│  08 │ Attack Command Simulator        │ Interaction: User-driven live injection. │
│  09 │ Empirical Model Governance      │ Rigor: Mathematical metrics & F1 scores. │
│  10 │ The Strategic Advantage         │ Consolidation: Executive value timeline. │
│  11 │ Enterprise Immunity             │ Ending: Secure state & deployment CTA.   │
└─────┴─────────────────────────────────┴──────────────────────────────────────────┘
```

### 2.1 Section Hierarchy & Relational Blueprint

#### Section 01: The Global Network Surface (Hero)
* **Primary Objective:** Establish an Apple Keynote / Palantir atmosphere. Communicate that enterprise networks operate 24/7 across global infrastructure.
* **Subsections:**
  * `01.A` Orbital 3D Globe with dynamic particle arcs (React Three Fiber).
  * `01.B` Primary Typography Frame: *"Networks Never Sleep. Neither Does NetSentry AI."*
  * `01.C` Sub-Headline Hierarchy & Live Telemetry Ticker (Global TPS, Active Nodes).
  * `01.D` Primary CTA Buttons: *"Launch Live SOC"* (smooth scroll to Sec 08) and *"Watch Threat Simulation"* (scroll trigger).
* **Transition to Next:** As the user scrolls down, the camera accelerates *toward* North America on the 3D globe, plunging through the atmosphere and entering a transatlantic submarine fiber-optic conduit.

#### Section 02: The SOC Crisis (The Problem)
* **Primary Objective:** Show why human inspection and legacy signature IDS fail against volumetric and multi-vector intrusions.
* **Subsections:**
  * `02.A` Cinematic Scroll-Linked Text Fade: *"Millions of flows per second. Traditional IDS sees noise. Humans see nothing."*
  * `02.B` The Volumetric Flood: A GPU-accelerated particle engine (10,000+ SVG/WebGL particles) accelerating to 60 FPS.
  * `02.C` The False-Positive Paradox: Legacy alert boxes popping up erratically, turning from amber to red, obscuring the screen.
* **Transition to Next:** A glowing cyan beam—the NetSentry AI containment field—sweeps horizontally across the viewport, absorbing the chaotic red particles and aligning them into structured data vectors.

#### Section 03: The Intelligence Pipeline (System Architecture)
* **Primary Objective:** Deconstruct the technical architecture of NetSentry AI using real rendered DOM/SVG nodes (no static images).
* **Subsections:**
  * `03.A` Flow Generator Stage (Scapy synthetic ingestion).
  * `03.B` FastAPI Ingress Stage (Pydantic validation & ASGI lifespan).
  * `03.C` Preprocessing Stage (`cleaner.py` → `InfReplacer` → `FeatureClipper`).
  * `03.D` Inference & Attribution Stage (XGBoost Classifier + SHAP `TreeExplainer`).
  * `03.E` Forecasting Stage (Facebook Prophet 5-min bin aggregations).
  * `03.F` Streamlit SOC Presentation Stage.
* **Transition to Next:** The user clicks or scrolls into the "Inference & Attribution" node, which scales up to fill 100% of the viewport, transporting the camera into the Live Threat Feed.

#### Section 04: Real-Time Threat Detection (Live SOC Feed)
* **Primary Objective:** Demonstrate the classification engine operating across the 8 coarse-grained CICIDS2017 attack families (Benign, DDoS, PortScan, DoS, Brute Force, Botnet, Web Attack, Other).
* **Subsections:**
  * `04.A` Telemetry Header Bar: Live TPS (e.g., `14,280 flows/s`), Average Latency (`1.8 ms`), Threat Counter.
  * `04.B` Reactive Threat Feed Grid: Rows slide in dynamically from the top with severity-coded left border badges (`CRITICAL`, `HIGH`, `MEDIUM`, `LOW`).
  * `04.C` Classification Pill & Confidence Score: e.g., `DDoS — 99.2% Confidence`.
* **Transition to Next:** An automated prompt pulses on the top-ranked critical DDoS row: *"Why was this flow flagged?"* Scrolling down zooms into this specific row, peeling back its outer shell to reveal the SHAP mathematical attribution.

#### Section 05: Explainable AI — SHAP Causal Studio
* **Primary Objective:** Prove that NetSentry AI is explainable. Display exact game-theoretic Shapley values (`phi_i`) in polynomial time.
* **Subsections:**
  * `05.A` The Explainer Headline: *"No Black Boxes. Every Prediction Mathematically Proven."*
  * `05.B` Animated D3.js SHAP Waterfall Plot: Exploding outward from the base value $E[f(x)]$ to the output model probability $f(x)$.
  * `05.C` Feature Contribution Bars: Positive forces (Red, driving toward attack: `Flow Duration +3.82`, `Flow Packets/s +2.41`) vs. Negative forces (Green, driving toward Benign: `Bwd Packet Length Max -0.95`).
  * `05.D` Natural Language Rationale Box: Automated text synthesis explaining the attribution in plain English for SOC analysts.
* **Transition to Next:** The horizontal SHAP bars morph into time-series data points, panning smoothly to the right onto a continuous temporal timeline.

#### Section 06: Traffic Forecasting (Facebook Prophet Horizon)
* **Primary Objective:** Show how NetSentry AI projects future network volume 60 periods ahead (5 hours at 5-minute resolution) to prevent saturation.
* **Subsections:**
  * `06.A` Headline: *"Anticipate Saturation 5 Hours Before Impact."*
  * `06.B` Plotly Interactive WebGL Line Chart: Rendering historical flow volumes (`ds`, `y`) in solid electric blue.
  * `06.C` Prophet Future Horizon: Dotted projection line (`yhat`) extending to the right, enveloped by a translucent 95% confidence interval band (`yhat_lower` to `yhat_upper`).
  * `06.D` Predictive Saturation Alert Banner: Triggered when `yhat_upper` crosses firewall port capacity.
* **Transition to Next:** The forecasting timeline tilts backward into 3D space, becoming the floor grid of an enterprise network topology.

#### Section 07: 3D Enterprise Topology (Force-Directed Graph)
* **Primary Objective:** Provide spatial context. Show how an attack traverses physical and virtual infrastructure.
* **Subsections:**
  * `07.A` 3D Force-Directed Graph (React Force Graph / Three.js): Node categories include Core Routers, Application Servers, Subnet Firewalls, and Client Endpoints.
  * `07.B` Packet Flow Edge Animations: Luminous particles traversing edges between nodes.
  * `07.C` Attack Path Highlighting: When a DDoS is detected, the compromised botnet nodes turn neon pink/red, and the vector path to the target database server pulses via anime.js.
* **Transition to Next:** A floating "Command Control Overlay" docks onto the bottom of the topology viewport, introducing the Attack Simulator.

#### Section 08: Live Attack Simulator (Interactive SOC Command)
* **Primary Objective:** Deliver an interactive sandbox where the user tests the AI against synthetic traffic profiles (`flow_generator.py`).
* **Subsections:**
  * `08.A` Simulation Control Deck: Four prominent, tactile glassmorphic toggle buttons: `[ Inject DDoS ]`, `[ Inject PortScan ]`, `[ Inject Botnet ]`, `[ Inject Web Attack ]`.
  * `08.B` Global Synchronized State Response: Pressing a button instantly updates:
    * The 3D Topology (attack vector lights up).
    * The Ingress Threat Feed (new critical rows stream in).
    * The SHAP Panel (feature weights re-render for the injected attack).
    * The Prophet Forecast (traffic spike registers on the horizon).
* **Transition to Next:** As the user deactivates the attack simulation, a drawer slides up from the bottom displaying empirical validation of model accuracy.

#### Section 09: Empirical Model Governance (Performance & Rigor)
* **Primary Objective:** Establish technical credibility for security architects and ML engineers.
* **Subsections:**
  * `09.A` Interactive Multi-Class Confusion Matrix: Rendering true vs. predicted classifications across Benign and 7 attack families.
  * `09.B` Animated Performance Gauges: Precision (`99.4%`), Recall (`98.9%`), Macro-F1 (`99.1%`), Accuracy (`99.6%`).
  * `09.C` Class-Weight Imbalance Documentation: Visual schematic showing how inverse-frequency weighting (`weight_map`) prevents minority class degradation.
* **Transition to Next:** The mathematical charts condense into 4 sleek horizontal milestones on an executive timeline.

#### Section 10: The Strategic Advantage (Executive Summary)
* **Primary Objective:** Translate technical excellence into enterprise business value.
* **Subsections:**
  * `10.A` Horizontal Interactive Timeline: `[ 1. Ingress Telemetry ]` → `[ 2. XGBoost Detection ]` → `[ 3. SHAP Explainability ]` → `[ 4. Prophet Prediction ]` → `[ 5. Automated SOC Remediation ]`.
  * `10.B` Executive Metric Callouts: `10x Faster Triage`, `Zero Black-Box Ambiguity`, `100% Local-First Data Privacy (No Cloud Telemetry Leaks)`.
* **Transition to Next:** The dark background lightens slightly with an ambient emerald aurora, signaling safety and network immunity.

#### Section 11: Enterprise Immunity (Final Call-to-Action)
* **Primary Objective:** Conclude the keynote narrative. Leave the user with a feeling of absolute security and clear next steps.
* **Subsections:**
  * `11.A` Final Narrative Frame: *"Visibility. Explainability. Prediction. Security."*
  * `11.B` All 3D Topology Nodes glowing in serene emerald (`#10b981`).
  * `11.C` Dual Enterprise CTAs:
    * `[ Deploy NetSentry AI Locally ]` (CLI install command modal: `pip install -r requirements.txt`).
    * `[ Request Enterprise Security Keynote ]` (Direct contact drawer).

---

## 3. User Journey & Section Architectural Matrix

Every section of the website is designed around six emotional and interaction criteria. This table serves as the specification for the frontend engineering and motion teams.

| Sec | Goal | Emotion | Core Message | Interaction | Animation Intent | Exit Transition |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **01** | Establish global scale & keynote aesthetic | Awe, Wonder, Professional Respect | Networks operate continuously; NetSentry AI provides 24/7 autonomous intelligence. | Scroll to rotate orbital Earth; hover on continental fiber nodes. | Slow, gravitational 3D rotation; subtle particle twinkling; fluid typography reveal. | Fast forward camera dive *through* atmospheric clouds into undersea fiber pipe. |
| **02** | Viscerally demonstrate IDS alert fatigue | Suspense, Overwhelm, Urgency | Human analysts cannot inspect millions of high-speed flows; traditional IDS creates noise. | Scroll velocity controls packet speed; hover over red anomaly particles. | Chaotic, high-speed particle collisions; erratically flashing alert badges. | Horizontal cyan containment beam sweeps viewport, structuring particles. |
| **03** | Explain the ML pipeline architecture | Intellectual Clarity, Structure | Full-stack local AI: Simulator → FastAPI → XGBoost → SHAP → Prophet → Dashboard. | Click/hover on architecture nodes to inspect data schemas and latency specs. | SVG vector paths pulsing with flowing data beads; node elevation on hover. | Camera zooms smoothly into the "XGBoost Classifier" node until it fills screen. |
| **04** | Show live multi-class intrusion detection | Professional Confidence | Detects 8 threat families with sub-millisecond latency and >99% confidence. | Click on table row to lock selection; filter by severity badge. | New rows smoothly slide down from top; numbers count up via anime.js. | Selected threat row expands, revealing causal mathematical layers underneath. |
| **05** | Eliminate black-box AI skepticism | Intellectual Empowerment, Trust | Exact Shapley additive explanations (`phi_i`) prove *why* every attack was flagged. | Hover over SHAP waterfall bars to see exact feature values and baseline deltas. | Bars grow outward from centerline via spring physics; text rationale typewriter reveal. | Horizontal SHAP bars morph into temporal dots, sliding right onto a line chart. |
| **06** | Demonstrate proactive traffic forecasting | Tactical Mastery, Control | Prophet projects traffic 60 periods ahead, predicting saturation 5 hours early. | Scrub across time axis; toggle 95% confidence interval overlay. | Line chart draws from left to right; confidence band fades in smoothly. | Chart floor tilts backward 60 degrees into 3D isometric network grid. |
| **07** | Map threats across physical infrastructure | Spatial Awareness | Attacks traverse distinct network hops; visibility across routers, servers, firewalls. | Orbit 3D camera; hover node for IP/MAC/Traffic; click node to trace attack path. | Force-directed nodes float with breathing physics; attack path glows neon red. | Glassmorphic command drawer slides up from bottom, docking into viewport. |
| **08** | Put user in command of the AI engine | Interactive Verification, Delight | The entire AI platform responds harmoniously in real time to synthetic attacks. | Press tactile injection buttons (`DDoS`, `PortScan`, `Botnet`, `Web Attack`). | Button press triggers global pulse; all charts, topology, and tables update simultaneously. | Command drawer docks; performance overlay slides down from top header. |
| **09** | Provide mathematical & empirical proof | Rigor, Scientific Trust | 99.4% Precision, 98.9% Recall, and class-weighted F1 across CICIDS2017/NSL-KDD. | Toggle between confusion matrix and radar chart; hover cells for exact counts. | Matrix cells animate background opacity based on value; gauge needles swing smoothly. | Metrics condense into 4 sleek horizontal milestone markers on a timeline. |
| **10** | Consolidate technical wins into business value | Executive Clarity, Value Alignment | Complete SOC transformation: from passive log viewing to proactive AI immunity. | Scroll-linked horizontal progress; hover milestone cards for architectural details. | Horizontal scroll progression; subtle ambient cyan glow illuminating milestones. | Dark slate background shifts toward deep emerald aurora; nodes turn green. |
| **11** | Drive enterprise conversion & local install | Complete Institutional Confidence | Secure, local-first, explainable AI is ready for deployment in your SOC today. | Click to copy CLI install command; click to launch interactive full-screen demo. | Serene, synchronized breathing of emerald network nodes; ambient glow ripple. | N/A (Terminal footer with documentation links and github repository reference). |

---

## 4. Scroll Storyboard (Cinematic Viewport Blueprint)

Every viewport is directed as a movie scene. Below is the storyboard specification for the primary narrative transition points.

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│                   SCENE 02 → SCENE 03: THE CONTAINMENT TRANSITION                │
├──────────────────────────────────────────────────────────────────────────────────┤
│                                                                                  │
│   [ VIEWPORT A: CHAOTIC FLOOD ]              [ VIEWPORT B: THE CONTAINMENT ]     │
│   *   .    •    *    .   •    *              =================================   │
│     •   RED ANOMALIES   *   •     ───►       ━━━► [ XGBOOST CLASSIFIER ] ━━━►    │
│   *   .    •    *    .   •    *              =================================   │
│   (Unstructured High-Speed PCAP)             (Cyan Glassmorphic AI Conduit)      │
│                                                                                  │
└──────────────────────────────────────────────────────────────────────────────────┘
```

### Scene 01: "The Orbital Sentinel" (Section 01 - Hero)
* **Camera Feel:** High-altitude orbital drone shot, slowly drifting eastward.
* **Visual Focus:** A massive, photorealistic 3D globe occupying the right 60% of the viewport. Surface renders dark oceans (`#020617`) with illuminated continental networks in electric blue (`#4facfe`).
* **Motion:** The globe rotates at 0.1 radians/sec. Fiber lines pulse with 2px light beads moving between major SOC hubs (London, New York, Tokyo, Frankfurt).
* **Content:** Left 40% features bold typography: `Networks Never Sleep.` followed by gradient cyan text: `Neither Does NetSentry AI.`
* **Transition:** As scroll velocity increases, camera dolly zooms into North America. The globe scales up 500%, dark oceans envelope the screen, transitioning to deep underwater fiber cables.
* **Expected Emotional Response:** Premium, Apple-grade engineering quality.

### Scene 02: "The Data Flood" (Section 02 - The SOC Crisis)
* **Camera Feel:** Inside a high-voltage submarine data conduit. Fast linear camera tracking.
* **Visual Focus:** 10,000 instanced WebGL particles streaming directly toward the camera at high velocity.
* **Motion:** 98% of particles are small emerald/cyan dots (`#10b981`). 2% are jagged, glowing red triangles (`#ef4444`) moving in erratic, non-linear trajectories (representing DDoS and PortScan floods). Legacy amber UI warning boxes flash and shake on screen, overlapping each other.
* **Content:** Headline fades in with anime.js letter-spacing contraction: `2.8 Million Flows. 15 Attack Vectors. 0 Seconds to React.`
* **Transition:** A vertical cyan laser line enters from the left edge of the viewport, sweeping rightward across the particle stream. As particles pass through the line, their erratic motion freezes and they snap into structured, equidistant JSON data vectors.
* **Expected Emotional Response:** Relief from chaos; admiration for system control.

### Scene 03: "The Mathematical Proof" (Section 05 - SHAP Explainability)
* **Camera Feel:** Isometric macro studio lens, zero perspective distortion.
* **Visual Focus:** An interactive D3.js SHAP Waterfall diagram floating inside a glassmorphic card with a 1px glowing border (`rgba(79, 172, 254, 0.2)`).
* **Motion:** Upon viewport intersection, the base value bar (`E[f(x)] = 0.12`) anchors at the bottom. Five feature attribution bars animate outward sequentially using cubic-bezier spring physics:
  * `Flow Duration (+3.82)` — Red bar expands rightward.
  * `Flow Packets/s (+2.41)` — Red bar expands rightward.
  * `Bwd Packet Length Max (-0.95)` — Emerald bar expands leftward.
* **Content:** Right side displays a real-time typewriter effect generating the SOC Natural Language Summary: *"Threat classified as **DDoS** (99.2% probability) driven by extreme packet frequency and sustained unidirectional flow duration."*
* **Transition:** The SHAP waterfall bars flatten horizontally, transforming into individual timestamp dots that drift rightward onto the Prophet forecasting chart.
* **Expected Emotional Response:** Complete intellectual trust; zero skepticism.

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│              SCENE 05: SHAP WATERFALL ATTRIBUTION STUDIO (D3.JS)                 │
├──────────────────────────────────────────────────────────────────────────────────┤
│                                                                                  │
│   BASE VALUE  [ E[f(x)] = 0.12 ]                                                 │
│                                                                                  │
│   Flow Duration         +3.82  ██████████████████████████████████► (RED)         │
│   Flow Packets/s        +2.41          █████████████████████►      (RED)         │
│   Fwd Packet Mean       +0.84                ████████►             (RED)         │
│   Bwd Packet Max        -0.95    ◄██████████                       (GREEN)       │
│   Flow IAT Std          -0.21         ◄██                          (GREEN)       │
│                                                                                  │
│   FINAL PROBABILITY   [ f(x) = 0.992 (CRITICAL DDoS ATTACK) ]                    │
│                                                                                  │
└──────────────────────────────────────────────────────────────────────────────────┘
```

### Scene 04: "The Proactive Horizon" (Section 06 - Prophet Forecasting)
* **Camera Feel:** Wide cinematic landscape view of a glowing data horizon.
* **Visual Focus:** A Plotly WebGL time-series chart spanning 90% of screen width.
* **Motion:** The historical flow line (`ds`, `y`) draws from left to right. As it reaches "now" (center screen), the line changes from solid cyan to a pulsing dotted electric blue line (`yhat`), projecting 60 time periods (5 hours) into the future. A semi-transparent blue confidence interval (`yhat_lower` to `yhat_upper`) expands smoothly around the projection.
* **Content:** At `T + 180 min`, the upper confidence band crosses a dotted horizontal red line (`FIREWALL CAPACITY THRESHOLD`). A floating glass warning badge animates in: `PREDICTIVE ALERT: SATURATION EXPECTED AT 14:00 UTC`.
* **Transition:** The entire chart plane rotates 60 degrees along the X-axis, receding into the background to become the grid floor for the 3D Enterprise Topology graph.
* **Expected Emotional Response:** Empowerment; the ability to see the future.

### Scene 05: "The Command Deck" (Section 08 - Interactive Simulator)
* **Camera Feel:** Over-the-shoulder command center view.
* **Visual Focus:** The complete interactive SOC interface: 3D topology on top-left, live threat feed on top-right, SHAP and Prophet charts below, and the tactile Simulation Deck anchored at bottom-center.
* **Motion:** When the user clicks `[ Inject DDoS ]`, a neon-red shockwave ripples from the button across the viewport. The 3D topology lights up with attack vectors; the threat feed counts up rapidly; the SHAP chart dynamically re-computes feature attributions.
* **Content:** Interactive control banner: `SIMULATION ACTIVE: CICIDS2017 DDOS SYNTHETIC PROFILE (10 FLOWS/SEC)`.
* **Transition:** Deactivating the button causes a serene emerald wave to wash down the screen, restoring all nodes to `BENIGN` status.
* **Expected Emotional Response:** Creative delight; tactical mastery.

---

## 5. Visual Language & Comprehensive Design System

The visual language of NetSentry AI rejects generic SaaS light-mode layouts, purple gradients, and cartoon illustrations. It embraces a **Dark Glassmorphic Keynote Aesthetic** inspired by Apple WWDC presentations, Palantir Gotham, Vercel's linear typography, and Cloudflare Radar's dark-sky telemetry.

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│                   THE NETSENTRY AI GLASSMORPHIC CARD ANATOMY                     │
├──────────────────────────────────────────────────────────────────────────────────┤
│  ┌────────────────────────────────────────────────────────────────────────────┐  │
│  │ [● CRITICAL]  DDoS Attack Flow #9482                    [ Confidence: 99.2% ] │  │
│  ├────────────────────────────────────────────────────────────────────────────┤  │
│  │                                                                            │  │
│  │   Background:  #1e293b with 40% opacity (backdrop-blur-xl)                 │  │
│  │   Border:      1px solid rgba(79, 172, 254, 0.15)                          │  │
│  │   Top Highlight: 1px inset rgba(255, 255, 255, 0.1) (Specular reflection)  │  │
│  │   Shadow:      0 20px 50px rgba(0, 0, 0, 0.5)                              │  │
│  │                                                                            │  │
│  └────────────────────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────────────────────┘
```

### 5.1 Typography Architecture
* **Primary Display Font:** `Inter Display` (Google Font) / `SF Pro Display`. Used for hero headlines, section titles, and high-impact metrics. Features tight letter-spacing (`-0.03em` to `-0.04em`) and heavy weights (`600 SemiBold`, `700 Bold`, `800 ExtraBold`).
* **Technical & Telemetry Font:** `JetBrains Mono` / `Geist Mono`. Strictly utilized for IP addresses, MAC addresses, SHAP mathematical vectors (`phi_i`), live flow rates, latency figures, and CLI terminal commands. Provides instant visual differentiation between editorial narrative and raw telemetry.
* **Body Font:** `Inter` (`300 Light`, `400 Regular`, `500 Medium`). Line height set to `1.6` for optimal dark-mode legibility. Letter-spacing set to `-0.01em`.

### 5.2 Grid, Rhythm & Asymmetric Negative Space
* **8pt / 4pt Spatial Baseline:** All padding, margins, and component heights conform strictly to an 8px grid (with 4px increments for micro-alignments).
* **12-Column Responsive Keynote Grid:** Max container width set to `1440px` with generous `64px` outer margins on desktop (`32px` on tablet, `16px` on mobile).
* **Asymmetric Negative Space:** Editorial sections utilize asymmetric layouts (e.g., 5-column left typography block, 7-column right interactive visualization) with massive vertical padding (`160px` to `240px` between distinct narrative acts) to prevent cognitive fatigue.

### 5.3 Colour Philosophy & Semantic Taxonomy
The color palette is engineered for high-contrast dark-mode visibility without eye strain. Pure black (`#000000`) is avoided in favor of deep slate and interstellar blues.

* **Canvas Backgrounds:**
  * Primary Deep Background: `#020617` (Slate 950 — Absolute void).
  * Section Elevation Background: `#08111f` (Custom deep navy slate).
  * Surface Layer (Cards/Panels): `#1e293b` (Slate 800 at 30% to 60% opacity).
* **Brand & Technical Accents:**
  * Electric Cyan (Primary Accent): `#4facfe` (Used for active telemetry, hover states, interactive edges).
  * Electric Violet (Secondary Accent): `#a855f7` (Used for ML model boundaries, LightGBM benchmarks).
  * Cyan Glow (Ambient Lighting): `rgba(79, 172, 254, 0.15)`.
* **Semantic Threat Palette (Strict Config Mapping):**
  * **Benign Traffic:** Emerald Green `#10b981` (`rgba(16, 185, 129, 0.8)`).
  * **DDoS Attack:** Critical Threat Red `#ef4444` (`rgba(239, 68, 68, 0.9)`).
  * **PortScan:** High Alert Amber `#f59e0b` (`rgba(245, 158, 11, 0.9)`).
  * **DoS (Slowloris/Hulk):** Tangerine Orange `#f97316`.
  * **Brute Force (SSH/FTP):** Purple `#a855f7`.
  * **Botnet:** Neon Pink `#ec4899`.
  * **Web Attack (XSS/SQLi):** Violet `#8b5cf6`.
  * **Other (Heartbleed/Infiltration):** Slate `#64748b`.

### 5.4 Glassmorphism, Lighting & Optical Depth
* **Multi-Layered Backdrop Blurs:** Surfaces use CSS `backdrop-blur-xl` (`24px` blur) combined with subtle background saturation (`backdrop-saturate-150`) to create genuine frosted glass.
* **Specular Borders:** Every glass panel features a dual-border treatment: an outer border of `1px solid rgba(79, 172, 254, 0.15)` and an inner top highlight of `1px inset rgba(255, 255, 255, 0.08)` to simulate overhead studio lighting.
* **Radial Spotlights:** Sections feature CSS radial gradients positioned behind interactive visualizations (e.g., `radial-gradient(600px circle at 50% 50%, rgba(79, 172, 254, 0.06), transparent 100%)`) to create optical depth without using heavy bitmap images.

### 5.5 Motion Language & GPU Acceleration
* **Zero-Layout-Shift (ZLS) Motion:** All animations operate strictly on `transform` (`translate3d`, `scale`, `rotate3d`) and `opacity` properties. Properties like `width`, `height`, `top`, or `left` are never animated.
* **anime.js Timeline Orchestration:** Key narrative sequences use synchronized `anime.timeline()` controllers linked to Lenis scroll progress, ensuring 60+ FPS execution even on integrated GPUs.
* **Spring & Damping Physics:** Hover interactions utilize spring physics (`stiffness: 120, damping: 14`) so elements feel physical, responsive, and weighty.

---

## 6. Story Pacing & Rhythm Analysis

A cinematic keynote must control pacing. If every section is high-velocity, the user becomes desensitized; if every section is dense text, the user bounces. The website alternates between **High-Velocity Spectacle**, **Analytical Stillness**, and **Tactical Interaction**.

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│                             NARRATIVE PACING WAVEFORM                            │
│                                                                                  │
│   SPECTACLE   ▲       ┌───┐                   ┌───┐                              │
│   (High Motion)       │   │                   │   │                  ┌───┐       │
│               │   ┌───┘   └───┐           ┌───┘   └───┐          ┌───┘   │       │
│   INTERACTION │   │           │   ┌───┐   │           │   ┌───┐  │       │       │
│   (Tactical)  │───┘           └───┘   └───┘           └───┘   └──┘       │       │
│               │                                                          │       │
│   ANALYTICAL  ▼                                                          └───    │
│   (Deep Read) 01  02  03  04  05  06  07  08  09  10  11                         │
│               ───────────────── SECTION INDEX ──────────────────►              │
└──────────────────────────────────────────────────────────────────────────────────┘
```

* **Section 01 (Hero): High Spectacle.** Moderate scroll speed. Large visual footprints.
* **Section 02 (The Problem): High Velocity.** High particle speed, intense visual movement, fast text punchlines.
* **Section 03 (Architecture): Analytical Deceleration.** Motion slows down to structured SVG flow loops. User slows their scroll to inspect the 6 architectural stages.
* **Section 04 (Live Feed): Controlled Tactical Rhythm.** Regular 1-second pulse intervals. Table rows slide in rhythmically.
* **Section 05 (SHAP Studio): Deep Analytical Stillness.** High concentration. Low background motion. The interface becomes calm so the analyst can digest Shapley feature attributions (`+3.82`, `-0.95`).
* **Section 06 (Forecasting): Cinematic Sweep.** Smooth horizontal chart panning. Wide visual expanse.
* **Section 07 (3D Topology) & 08 (Simulator): Peak Tactical Interaction.** The user stops scrolling entirely and spends 2 to 3 minutes interacting with the 3D graph and injection buttons.
* **Section 09 (Governance) & 10 (Timeline): Authoritative Calm.** Crisp metrics, structured tables, executive milestones.
* **Section 11 (Ending): Serene Release.** Slow emerald breathing glow. Simple, high-contrast CTA buttons.

---

## 7. Interaction Design & Micro-Interactions

Every interaction is engineered to reward user curiosity and reinforce the underlying technical capabilities of the NetSentry AI package (`classifier.py`, `explainer.py`, `forecaster.py`, `flow_generator.py`).

### 7.1 Progressive Disclosure on Hover & Click
* **Threat Table Rows (Section 04):**
  * *Default State:* Displays Timestamp, Attack Family Badge, Target IP, and Confidence (`99.2%`).
  * *Hover State:* Background shifts from `#1e293b` (30% opacity) to `#1e293b` (70% opacity). A subtle right-arrow chevron slides 4px to the right.
  * *Click State:* Row expands vertically via an anime.js height transition, embedding a live micro-SHAP waterfall chart directly inline, revealing the top 3 contributing features for that specific PCAP flow.
* **Architecture Nodes (Section 03):**
  * *Hover State:* Node border changes from cyan `rgba(79, 172, 254, 0.2)` to solid `#4facfe`. A floating tooltip card appears instantly (`transition-opacity duration-150`) displaying module metadata: e.g., `Module: netsentry.preprocessing.cleaner | Latency: 0.12ms | Input: 78 Features`.

### 7.2 Tactical Button Feedback (The Attack Simulator - Section 08)
* *Default State:* Glassmorphic button with subtle 1px border and glowing text badge.
* *Hover State:* Button elevates 2px (`translate-y: -2px`); outer cyan glow intensifies (`box-shadow: 0 0 25px rgba(79, 172, 254, 0.4)`).
* *Active / Press State:* Button depresses (`translate-y: 1px`); an immediate SVG radial shockwave expands outward across the command deck.
* *Active State Lock:* While a simulation is streaming (`--mode stream`), the button border pulses continuously with the semantic attack color (e.g., Red `#ef4444` for DDoS), and an adjacent live counter increments: `[ 120 Flows Injected ]`.

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│                   TACTICAL SIMULATION BUTTON STATE TRANSITION                    │
├──────────────────────────────────────────────────────────────────────────────────┤
│                                                                                  │
│   [ DEFAULT ]          [ HOVER ]             [ ACTIVE / STREAMING ]              │
│   ┌──────────────┐     ┌──────────────┐      ┏━━━━━━━━━━━━━━┓  (Pulsing Red)     │
│   │  Inject DDoS │ ──► │  Inject DDoS │  ──► ┃  Inject DDoS ┃  ──► [120 Flows]   │
│   └──────────────┘     └──────────────┘      ┗━━━━━━━━━━━━━━┛                    │
│   1px cyan border      Elevates -2px         Red glow border                     │
│                        Glow intensifies      Shockwave ripples                   │
│                                                                                  │
└──────────────────────────────────────────────────────────────────────────────────┘
```

### 7.3 Parallax & Cursor-Responsive Telemetry
* Across desktop viewports, floating ambient telemetry widgets (e.g., small HUD cards displaying `CICIDS2017 Memory Downcast: float32`, `Correlation Threshold: 0.95`) exhibit subtle inverse mouse parallax (`-15px` to `+15px` displacement on X/Y axes), creating a tactile 3D depth field.

---

## 8. Data Visualization Strategy & Architectural Placement

To satisfy the explicit requirement that **every chart must be functional and render real data**, we assign specific visualization libraries to each technical capability, ensuring no static mockups or fake PNG screenshots are used.

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│                       VISUALIZATION ENGINE MAPPING MATRIX                        │
├─────────────────────┬───────────────────────────┬────────────────────────────────┤
│ VISUALIZATION TYPE  │ TARGET SECTION & MODULE   │ RENDERING ENGINE & TECHNICAL   │
├─────────────────────┼───────────────────────────┼────────────────────────────────┤
│ 3D Force Graph      │ Sec 07: Enterprise Topo   │ React Force Graph / Three.js   │
│ SHAP Waterfall      │ Sec 05: Causal Studio     │ D3.js (SVG / Canvas)           │
│ 60-Period Horizon   │ Sec 06: Prophet Forecast  │ Plotly WebGL (React-Plotly.js) │
│ Streaming Feed      │ Sec 04: Live Ingress Feed │ Custom Virtualized HTML/CSS    │
│ Multi-Class Matrix  │ Sec 09: Model Governance  │ Custom CSS Grid Heatmap        │
│ Architecture Pipes  │ Sec 03: Intelligence Pipe │ Animated SVG Paths + anime.js  │
│ Attack Heatmap      │ Sec 08: Attack Simulator  │ D3.js Canvas Heatmap           │
└─────────────────────┴───────────────────────────┴────────────────────────────────┘
```

### 8.1 3D Force-Directed Network Topology (Section 07)
* **Library:** `react-force-graph-3d` (powered by React Three Fiber / Three.js).
* **Why Placed Here:** Security analysts need spatial context to understand the *blast radius* of an intrusion.
* **Technical Implementation:** Renders 60+ nodes representing a corporate topology (Gateway Router, DMZ Firewall, Web Application Servers, Internal Database, SOC Endpoint). Edges represent network interfaces.
* **Data Integration:** Consumes synthetic topology JSON. When an attack is simulated in Section 08, the target node's material texture shifts from emerald to critical red, and directional particle streams along the connecting edge accelerate from 1 px/s to 15 px/s.

### 8.2 Exact SHAP Waterfall & Force Plots (Section 05)
* **Library:** `D3.js` (custom SVG renderers for pixel-perfect glassmorphism).
* **Why Placed Here:** Placed immediately after the general classification feed to answer the critical SOC question: *"Why should I trust this prediction?"*
* **Technical Implementation:** Directly visualizes the output of [`explainer.py`](file:///c:/Users/GARV%20ANAND/Downloads/krish%20project/NetSentry-AI/netsentry/models/explainer.py).
  * Base Value line ($E[f(x)]$) anchored at baseline.
  * Individual horizontal bars representing top features (`Flow Duration`, `Flow Packets/s`, `Bwd Packet Length Max`, `Flow IAT Mean`).
  * Red bars point right (increasing probability of attack); Green bars point left (reducing probability).
  * Hovering any bar displays the raw feature value from the PCAP flow (e.g., `Flow Duration = 1,420,000 µs`).

### 8.3 60-Period Prophet Forecasting Horizon (Section 06)
* **Library:** `Plotly.js` (`react-plotly.js` WebGL line chart for high-performance rendering).
* **Why Placed Here:** Transitions the narrative from *current* detection to *future* capacity forecasting.
* **Technical Implementation:** Renders 120 historical 5-minute time bins (`ds`) alongside the 60-period forward forecast (`FORECAST_HORIZON = 60`) from [`forecaster.py`](file:///c:/Users/GARV%20ANAND/Downloads/krish%20project/NetSentry-AI/netsentry/models/forecaster.py).
  * `y` (Historical traffic) = Solid electric blue `#4facfe`.
  * `yhat` (Predicted trend) = Dotted cyan line.
  * `yhat_lower` / `yhat_upper` = Translucent blue confidence interval (`rgba(79, 172, 254, 0.18)`).
  * Dynamic threshold line indicating maximum interface capacity (`10,000 flows/5min`).

### 8.4 Empirical Multi-Class Confusion Matrix (Section 09)
* **Library:** Custom CSS Grid with D3.js color scales (`d3-scale-chromatic`).
* **Why Placed Here:** Serves as the ultimate technical proof for security architects evaluating XGBoost/LightGBM accuracy across CICIDS2017 attack classes.
* **Technical Implementation:** An 8x8 matrix plotting True Class (rows) against Predicted Class (columns) for `Benign`, `DDoS`, `PortScan`, `DoS`, `Brute Force`, `Botnet`, `Web Attack`, and `Other`.
* **Interactive Behavior:** Diagonal cells (correct classifications) render in deep emerald `#10b981` with opacity scaled to classification count. Off-diagonal cells (errors) render in subtle amber `#f59e0b`. Hovering any cell pops an analytical overlay: e.g., `True: DDoS | Predicted: Benign | Count: 4 samples (0.04% error rate)`.

---

## 9. Content Strategy & Editorial Hierarchy

The copywriting strategy rejects generic marketing claims ("Supercharge your security with next-gen AI") in favor of **Authoritative Technical Precision**. The tone reads like an Apple product introduction narrated by a senior SOC architect.

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│                         SECTION CONTENT BLUEPRINT TABLE                          │
├─────┬────────────────────────────────┬───────────────────────────┬───────┬───────┤
│ SEC │ HEADLINE PURPOSE               │ SUPPORTING TEXT PURPOSE   │ METRIC│ DEPTH │
├─────┼────────────────────────────────┼───────────────────────────┼───────┼───────┤
│ 01  │ Establish 24/7 global vigilant │ Frame modern SOC scope &  │ Global│  2/5  │
│     │ defense.                       │ local-first architecture. │ TPS   │       │
│ 02  │ State the mathematical scale of│ Show why human triage &   │ 2.8M  │  3/5  │
│     │ network data floods.           │ legacy IDS fail.          │ Flows │       │
│ 03  │ Name the complete 6-stage ML   │ Explain zero-latency local│ 0.12ms│  4/5  │
│     │ execution pipeline.            │ Parquet & Joblib stack.   │ Latenc│       │
│ 04  │ Show real-time multi-class     │ Frame the 8 coarse attack │ 99.2% │  4/5  │
│     │ threat identification.         │ families of CICIDS2017.   │ Confid│       │
│ 05  │ Eliminate black-box AI         │ Explain exact polynomial- │ phi_i │  5/5  │
│     │ skepticism via SHAP.           │ time TreeExplainer math.  │ Shaply│       │
│ 06  │ Introduce 60-period forward    │ Describe Prophet additive │ 5 Hour│  4/5  │
│     │ capacity forecasting.          │ time-series binning.      │ Horizn│       │
│ 07  │ Provide physical & virtual     │ Map attack propagation    │ 60+   │  3/5  │
│     │ infrastructure context.        │ across network hops.      │ Nodes │       │
│ 08  │ Invite interactive verification│ Instruct user on synthetic│ 10    │  4/5  │
│     │ of the AI engine.              │ profile injection modes.  │ Flw/sc│       │
│ 09  │ Deliver mathematical proof of  │ Detail class-weighting and│ 99.4% │  5/5  │
│     │ model governance.              │ stratified K-fold metrics.│ F1    │       │
│ 10  │ Translate technical wins into  │ Consolidate executive ROI │ 10x   │  2/5  │
│     │ enterprise ROI.                │ and zero-cloud privacy.   │ Speed │       │
│ 11  │ Call to action for local CLI   │ Provide clear terminal    │ 100%  │  1/5  │
│     │ deployment.                    │ installation commands.    │ Local │       │
└─────┴────────────────────────────────┴───────────────────────────┴───────┴───────┘
```

### 9.1 Editorial Spec Sample: Section 05 (Explainable AI - SHAP Studio)
* **Primary Headline (Inter Display 700):**
  > **No Black Boxes. Every Prediction Mathematically Proven.**
* **Supporting Narrative (Inter 400):**
  > Traditional neural networks ask SOC analysts to trust opaque probability scores. NetSentry AI integrates exact game-theoretic Shapley Additive Explanations (`shap.TreeExplainer`) directly into the inference loop. In polynomial time, the system computes the exact causal contribution (`phi_i`) of every network packet feature—transforming raw math into clear, natural-language threat summaries.
* **Interactive Element Label (JetBrains Mono 500):**
  > `[ SELECT HISTORICAL INGRESS PCAP — CICIDS2017_FRIDAY_DDOS.CSV ]`
* **Technical Depth Level:** **5 / 5** (Explicitly references game theory, TreeExplainer polynomial execution, and individual feature vectors like `Fwd Packet Length Max`).

---

## 10. Comprehensive Design Tokens & Engineering Specification

This section serves as the **Design Tokens JSON / CSS Custom Properties Specification** for immediate implementation in `tailwind.config.ts` and global CSS styles.

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│                      SEMANTIC DESIGN TOKEN COLOR HIERARCHY                       │
├──────────────────────────────────────────────────────────────────────────────────┤
│                                                                                  │
│   CANVAS:   #020617 (Slate 950) ──► #08111f (Deep Navy)                          │
│   SURFACE:  #1e293b (Slate 800) at 40% Opacity + backdrop-blur-xl (24px)         │
│   BORDER:   1px solid rgba(79, 172, 254, 0.15) (Cyan Specular)                   │
│                                                                                  │
│   SEMANTIC THREAT PALETTE:                                                       │
│   [ BENIGN ]   #10b981 (Emerald)     [ DDoS ]       #ef4444 (Critical Red)       │
│   [ PORTSCAN ] #f59e0b (Amber)       [ BRUTE_FORC ] #a855f7 (Purple)             │
│   [ DOS ]      #f97316 (Orange)      [ BOTNET ]     #ec4899 (Neon Pink)          │
│                                                                                  │
└──────────────────────────────────────────────────────────────────────────────────┘
```

### 10.1 Color Palette Tokens (`hsl` & `hex` mapping)
```typescript
// tailwind.config.ts tokens specification
export const colors = {
  canvas: {
    DEFAULT: "#020617",      // Slate 950 - Complete Background Void
    elevated: "#08111f",     // Navy Slate - Section Card Floor
    subtle: "#0f172a",       // Slate 900 - Interactive Well
  },
  surface: {
    card: "rgba(30, 41, 59, 0.45)",        // Slate 800 at 45% - Glass Panel
    hover: "rgba(30, 41, 59, 0.70)",       // Slate 800 at 70% - Active Row
    active: "rgba(51, 65, 85, 0.80)",      // Slate 700 at 80% - Selected State
  },
  border: {
    DEFAULT: "rgba(79, 172, 254, 0.15)",   // Translucent Electric Cyan
    hover: "rgba(79, 172, 254, 0.40)",     // Intensified Cyan Hover Border
    specular: "rgba(255, 255, 255, 0.10)",  // Inner Top Reflected Highlight
  },
  accent: {
    cyan: "#4facfe",         // Primary Electric Cyan (Brand & Active UI)
    violet: "#a855f7",       // Secondary Electric Violet (ML Architecture)
  },
  threat: {
    benign: "#10b981",       // Emerald 500 - Normal Traffic
    ddos: "#ef4444",         // Red 500 - Critical DDoS Alert
    portscan: "#f59e0b",     // Amber 500 - PortScan Probing
    dos: "#f97316",          // Orange 500 - Slowloris / Hulk DoS
    brute_force: "#a855f7",  // Purple 500 - SSH/FTP Patator
    botnet: "#ec4899",       // Pink 500 - Botnet Activity
    web_attack: "#8b5cf6",   // Violet 500 - SQLi / XSS Attack
    other: "#64748b",        // Slate 500 - Rare Heartbleed / Infiltration
  },
  text: {
    primary: "#f8fafc",      // Slate 50 - High Contrast Headline
    secondary: "#cbd5e1",    // Slate 300 - Narrative Body Text
    muted: "#64748b",        // Slate 500 - Telemetry Timestamps & Units
    mono: "#38bdf8",         // Sky 400 - Terminal & Mathematical Data
  }
};
```

### 10.2 Typography Scale Tokens
```typescript
export const typography = {
  fontFamily: {
    display: ['"Inter Display"', '"SF Pro Display"', 'system-ui', 'sans-serif'],
    body: ['"Inter"', 'system-ui', 'sans-serif'],
    mono: ['"JetBrains Mono"', '"Geist Mono"', 'monospace'],
  },
  fontSize: {
    "hero-title": ["64px", { lineHeight: "1.05", letterSpacing: "-0.04em", fontWeight: "800" }],
    "section-title": ["48px", { lineHeight: "1.10", letterSpacing: "-0.03em", fontWeight: "700" }],
    "card-title": ["24px", { lineHeight: "1.30", letterSpacing: "-0.02em", fontWeight: "600" }],
    "body-large": ["18px", { lineHeight: "1.65", letterSpacing: "-0.01em", fontWeight: "400" }],
    "body-default": ["16px", { lineHeight: "1.60", letterSpacing: "-0.01em", fontWeight: "400" }],
    "telemetry-mono": ["13px", { lineHeight: "1.40", letterSpacing: "0.02em", fontWeight: "500" }],
    "badge-mono": ["11px", { lineHeight: "1.20", letterSpacing: "0.05em", fontWeight: "700" }],
  }
};
```

### 10.3 Spacing, Elevation & Glassmorphism Tokens
```typescript
export const layoutTokens = {
  spacing: {
    "section-gap": "200px",  // Vertical separation between narrative acts
    "card-padding": "32px",  // Internal glass card padding
    "grid-gutter": "24px",   // Horizontal column spacing
  },
  borderRadius: {
    "panel": "24px",         // Primary glassmorphic cards
    "widget": "16px",        // Interior telemetry cards
    "button": "12px",        // Interactive CTA toggle buttons
    "pill": "9999px",        // Severity and classification badges
  },
  blur: {
    "glass": "24px",         // CSS backdrop-blur-xl
    "glass-subtle": "12px",  // CSS backdrop-blur-md for smaller overlays
  },
  boxShadow: {
    "glass-panel": "0 20px 50px rgba(0, 0, 0, 0.55), 0 0 20px rgba(79, 172, 254, 0.08)",
    "glow-cyan": "0 0 30px rgba(79, 172, 254, 0.35)",
    "glow-threat": "0 0 35px rgba(239, 68, 68, 0.45)",
    "inner-specular": "inset 0 1px 0 rgba(255, 255, 255, 0.12)",
  }
};
```

### 10.4 Motion & Timeline Orchestration Tokens
```typescript
export const motionTokens = {
  easing: {
    "apple-ease": "cubic-bezier(0.16, 1, 0.3, 1)",        // WWDC smooth deceleration
    "spring-snappy": "cubic-bezier(0.34, 1.56, 0.64, 1)", // Tactical interactive snap
    "linear-continuous": "linear",                        // Orbital globe & packet loops
  },
  duration: {
    "micro": 150,            // Hover state shifts (ms)
    "ui-expand": 350,        // Drawer height & row expansion (ms)
    "camera-pan": 1200,      // Viewport-to-viewport cinematic pan (ms)
    "globe-rotation": 40000, // 360-degree orbital rotation loop (ms)
  },
  springPhysics: {
    stiffness: 120,
    damping: 14,
    mass: 1.0,
  }
};
```

---

## 11. Engineering Implementation Roadmap (Next.js 15 & React 19)

To ensure this specification can be implemented without ambiguity by the 20-person frontend engineering team, the codebase must adhere strictly to the following modular architecture:

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│                   NEXT.JS 15 APP ROUTER DIRECTORY ARCHITECTURE                   │
├──────────────────────────────────────────────────────────────────────────────────┤
│  src/                                                                            │
│  ├── app/                                                                        │
│  │   ├── layout.tsx                # Lenis smooth scroll & global dark theme     │
│  │   └── page.tsx                  # Sequence of 11 modular section components   │
│  ├── components/                                                                 │
│  │   ├── narrative/                # High-level cinematic narrative sections     │
│  │   │   ├── 01-HeroGlobe.tsx      # Section 01: Three.js orbital globe          │
│  │   │   ├── 02-DataFlood.tsx      # Section 02: WebGL particle flood            │
│  │   │   ├── 03-Architecture.tsx   # Section 03: SVG data-flow architecture      │
│  │   │   ├── 04-LiveThreatFeed.tsx # Section 04: Streaming reactive table        │
│  │   │   ├── 05-ShapStudio.tsx     # Section 05: D3.js waterfall attribution     │
│  │   │   ├── 06-ProphetHorizon.tsx # Section 06: Plotly WebGL forecasting chart  │
│  │   │   ├── 07-ForceTopology.tsx  # Section 07: 3D Force-Directed Graph         │
│  │   │   ├── 08-AttackSimulator.tsx# Section 08: Interactive Command Deck        │
│  │   │   ├── 09-ModelGovernance.tsx# Section 09: Heatmap & F1-Score gauges       │
│  │   │   ├── 10-ValueTimeline.tsx  # Section 10: Executive horizontal timeline   │
│  │   │   └── 11-ImmunityCta.tsx    # Section 11: Final terminal CTA & footer     │
│  │   ├── ui/                       # Glassmorphic primitives (Cards, Badges)     │
│  │   └── visualizations/           # Pure D3 / Plotly / Three.js renderers       │
│  ├── lib/                                                                        │
│  │   ├── anime-orchestrator.ts     # anime.js timeline scroll hooks              │
│  │   └── mock-socket-stream.ts     # Local synthetic flow generator (FastAPI API)│
│  └── tokens/                                                                     │
│      └── design-system.ts          # Exported design tokens source of truth      │
└──────────────────────────────────────────────────────────────────────────────────┘
```

### 11.1 Mock API Schema (Connecting to FastAPI Backend)
To ensure seamless integration with the actual backend (`netsentry.api.main:app`), all frontend visualizers must consume a standardized TypeScript interface mirroring the JSON contract of [`/predict`](file:///c:/Users/GARV%20ANAND/Downloads/krish%20project/NetSentry-AI/netsentry/api/routes/predict.py) and [`/forecast`](file:///c:/Users/GARV%20ANAND/Downloads/krish%20project/NetSentry-AI/netsentry/api/routes/forecast.py):

```typescript
export type ThreatFamily = 
  | "Benign" 
  | "DDoS" 
  | "PortScan" 
  | "DoS" 
  | "Brute Force" 
  | "Botnet" 
  | "Web Attack" 
  | "Other";

export interface ShapAttribution {
  feature_name: string;      // e.g., "Flow Duration"
  feature_value: number;     // e.g., 1420000
  shap_value: number;        // e.g., +3.82
  direction: "attack" | "benign";
}

export interface IngressFlowEvent {
  flow_id: string;           // UUIDv4
  timestamp: string;         // ISO 8601 UTC
  source_ip: string;
  destination_ip: string;
  protocol: "TCP" | "UDP";
  predicted_class: ThreatFamily;
  confidence: number;        // 0.00 to 1.00
  severity: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
  shap_explanation: {
    base_value: number;
    top_features: ShapAttribution[];
    natural_language: string; // SOC analyst text rationale
  };
}

export interface ProphetForecastPoint {
  ds: string;                // ISO 8601 Timestamp (5-minute bin)
  y: number | null;          // Historical flow count (null for future horizon)
  yhat: number;              // Prophet point prediction
  yhat_lower: number;        // 95% Confidence Interval Lower Band
  yhat_upper: number;        // 95% Confidence Interval Upper Band
}
```

---

## 12. Summary of Architectural Verification

This design specification provides the complete **Principal Product Design Blueprint** for NetSentry AI:
1. **Narrative Integrity:** The user ascends from raw, chaotic global network traffic through mathematical AI detection, SHAP causality, Prophet time-series prediction, and interactive SOC control.
2. **Visual Polish:** Implements an Apple WWDC / Palantir Gotham dark glassmorphic design system with HSL/HEX semantic threat palettes, 1px cyan specular borders, and zero-layout-shift GPU motion.
3. **Interactive Depth:** Replaces static SaaS feature grids with 11 functional, data-driven visualizers (3D force graphs, D3.js SHAP waterfall studios, Plotly WebGL Prophet charts, and live attack injection simulators).
4. **Local-First Technical Grounding:** Every headline, metric, badge, and interactive control directly represents the underlying capabilities of the NetSentry AI Python library (`XGBClassifier`, `TreeExplainer`, `Prophet`, and `Scapy` synthetic flow generation).

This document serves as the authoritative blueprint for the engineering team to commence Next.js 15 frontend architecture and visual component development.
