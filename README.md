# VayuMitra — India's Urban Air Quality Copilot

Built for **Hack2Skill × Google for Developers PromptWars Virtual — Challenge 6: Urban Air Quality Assistant**.

- **Live Deployed App:** https://vayumitra-urban-air-quality.vercel.app
- **Public GitHub Repo:** https://github.com/vaavgit/vayumitra-urban-air-quality

VayuMitra helps Indian households, daily commuters, parents, seniors with respiratory sensitivities, and Resident Welfare Associations (RWAs) navigate winter smog and urban air pollution using **real-time verified telemetry**, **deterministic CPCB/GHG/ASHRAE calculations**, **all-India state & city atmospheric backdrops**, **WCAG 2.2 AA accessibility controls**, and **Google Gemini 3.8 Flash** personalization.

---

## Chosen Vertical & Target Personas

**Vertical:** Multi-Generational Urban Indian Household & Daily Commuter Copilot

The application adapts its exposure thresholds, scheduling, indoor air quality (IAQ) interventions, and emission metrics across four personas:

1. **Daily Commuter** (`commuter`) — evaluates modal shift (Private Car / Two-Wheeler → Metro / Rail), quantifying CO₂e avoided (`kg/day`), inhaled PM2.5 reduction, and an **8-mode transit comparison table**.
2. **Family with Young Children** (`family`) — prioritizes school-commute timing, children's outdoor activity safety thresholds, and household ventilation hygiene.
3. **Senior / Asthmatic Member** (`senior`) — tightens CPCB sensitivity advisories (e.g., reliever inhaler reminders, sealed-window schedules, non-commuter indoor protection).
4. **RWA / Community Coordinator** (`community`) — scales recommendations to society/neighborhood actions (zero biomass/leaf burning patrols, pooled carpool shuttles, road dust suppression).

---

## Approach & Logic

### 1. Grounded Telemetry & Thermal Inversion Analysis (Never LLM-Hallucinated)
AI models never generate or alter air quality readings. All pollutant concentrations and weather data are fetched live on the server via `/api/air-quality` and `/api/plan` from **Open-Meteo APIs** (covering all Indian cities, all 28 States & 8 UTs, and browser GPS geolocation, zero third-party AQ API key required):
- **Open-Meteo Geocoding API** (`countryCode=IN`) resolves Indian city and state queries (`/api/geocode`).
- **Open-Meteo Air Quality API** retrieves live `PM2.5`, `PM10`, `NO₂`, `SO₂`, `O₃`, `CO`, and 48-hour hourly forecasts in `Asia/Kolkata` (IST).
- **Open-Meteo Weather Forecast API** retrieves ambient temperature, relative humidity, and current/hourly wind speed (`km/h`) to assess surface **thermal inversion / smog trap risk**.

### 2. Deterministic Domain Engines
Before calling Gemini, pure TypeScript modules compute verifiable physical metrics:
- **CPCB Indian NAQI Engine** ([`src/lib/aqi/cpcbNaqi.ts`](src/lib/aqi/cpcbNaqi.ts)): Official Central Pollution Control Board sub-indices, dominant pollutant, CPCB band (`Good` through `Severe`), and sensitivity-aware advisories.
- **Diurnal Clean-Air Window Finder** ([`src/lib/aqi/diurnalWindow.ts`](src/lib/aqi/diurnalWindow.ts)): Scans upcoming 48-hour IST forecasts to surface the top 3 non-overlapping 2-hour ventilation windows tie-broken by wind dispersion.
- **Impact, Transit Matrix & ASHRAE CADR Engine** ([`src/lib/aqi/impactCalculator.ts`](src/lib/aqi/impactCalculator.ts)): Uses India GHG Protocol factors (`0.192 kg CO₂e/km` car vs `0.019 kg CO₂e/km` metro), inhaled PM2.5 relative factors across 8 commute modes, mature tree CO₂ sequestration (`21.77 kg/yr`), ASHRAE 5 ACH purifier CADR sizing, and first-order 80% PM2.5 clearance time.
- **Deterministic Fallback Planner** ([`src/lib/aqi/deterministicPlan.ts`](src/lib/aqi/deterministicPlan.ts)): Guarantees a complete 3-pillar plan even if `GEMINI_API_KEY` is omitted or upstream calls fail.

### 3. GenAI Personalization Layer (`@google/genai` + `gemini-3.8-flash`)
- Uses the Interactions API (`client.interactions.create`) with strict JSON Schema enforcement in `/api/plan`, plus automatic multi-model failover (`gemini-3.8-flash` → `gemini-3.5-flash-lite` → `gemini-3.1-flash-lite`).
- Outputs pass Zod schema validation (`AIPlanResponseSchema`), and the server locks deterministic `co2eSavedKgPerDay`, `pm25ReductionPercent`, and `treeEquivalent` values so the LLM never alters calculated metrics.
- Multi-turn Q&A in `/api/chat` uses `previous_interaction_id` grounded exclusively in the active city's real-time telemetry.

### 4. Interactive Tools, All-India Landmarks & Accessibility
- **Interactive Room CADR Calculator** ([`src/components/CADRCalculator.tsx`](src/components/CADRCalculator.tsx)): Live floor-area & purifier-CFM sliders showing target CADR, achieved ACH, 80% clearance time, and CFM deficit alerts.
- **8-Mode Transit Comparison Matrix** ([`src/components/PlanCards.tsx`](src/components/PlanCards.tsx)): Live PM2.5 inhaled dose, duration, CO₂e/day, and exposure risk across Metro, EV, Car, Bus, Auto CNG, Two-Wheeler, Cycling, and Walking.
- **City & State Landmarks** ([`src/lib/landmarks/`](src/lib/landmarks/resolver.ts), [`src/components/CityAtmosphere.tsx`](src/components/CityAtmosphere.tsx)): Dedicated architectural vector illustrations and biome tints covering all 28 States, 8 Union Territories, and major cities, dynamically shifting sky/mist/wind visuals by CPCB AQI band.
- **WCAG 2.2 AA Accessibility** ([`ACCESSIBILITY.md`](ACCESSIBILITY.md)): Header display selector (`Default View`, `High Contrast`, `Reduced Motion`), EN / हिं toggle, WAI-ARIA 1.2 combobox/tabs/dialog focus trap, `.sr-only` SVG twins beside gauges & charts, keyboard chart inspection (`ArrowLeft`/`ArrowRight`), and Web Speech `Read Full Plan` narration.

---

## Architecture Overview

```text
[City / State Search / Preset / GPS]
                │
                ▼
     GET /api/air-quality  ──► Open-Meteo (Geocoding + AQ + Weather in parallel, 10m TTL cache)
                │
                ├──► CPCB NAQI + Inversion Risk Engine
                └──► 48h Diurnal Window Scanner
                │
                ▼
        POST /api/plan ──► Impact + CADR + Transit Engine (India GHG & ASHRAE 5 ACH)
                │
                ├──(GEMINI_API_KEY set)──► Gemini 3.8 Flash (Schema JSON) ──► Zod + Metric Lock
                └──(Offline fallback)────► Deterministic Physics-Engine Plan
                │
                ▼
     Modular Memoized UI + Interactive CADR Sliders + 8-Mode Matrix + Chat Dialog
```

---

## Documentation & Engineering Standards

- [`CODE_QUALITY.md`](CODE_QUALITY.md) — Modular directory layout, strict TypeScript flags, `React.memo` & ESLint rules
- [`SECURITY.md`](SECURITY.md) — Server key custody, hardened CSP/HSTS/COOP/CORP headers, 32 KB payload guard, prompt sanitization
- [`TESTING.md`](TESTING.md) — 5-tier Vitest architecture (**18 suites, 154 tests, 97.47% line coverage**)
- [`ACCESSIBILITY.md`](ACCESSIBILITY.md) — WCAG 2.2 AA patterns, `.sr-only` twins, keyboard navigation & display modes
- [`.github/workflows/ci.yml`](.github/workflows/ci.yml) — Automated typecheck, lint, test, and build CI pipeline

---

## Local Setup & Verification

```bash
npm install
cp .env.example .env.local
# Add your Gemini API key from https://aistudio.google.com/apikey to .env.local:
# GEMINI_API_KEY=your_key_here

npm run dev
```

### Verification Commands
```bash
npx tsc --noEmit          # Strict TS (noUnusedLocals, noUnusedParameters, noFallthroughCasesInSwitch)
npm run lint              # ESLint 0 errors, 0 warnings, 0 suppressions
npm run test              # 18 Vitest suites, 154 tests passing
npm run test:coverage     # V8 coverage across lib/, hooks/, and api/
npm run build             # Next.js 16 production build
```
