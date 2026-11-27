# VayuMitra — India's Urban Air Quality Copilot

Built for **Hack2Skill × Google for Developers PromptWars Virtual — Challenge 6: Urban Air Quality Assistant**.

- **Live Deployed App:** https://vayumitra-urban-air-quality.vercel.app
- **Public GitHub Repo:** https://github.com/vaavgit/vayumitra-urban-air-quality

VayuMitra helps Indian households, daily commuters, parents, seniors with respiratory sensitivities, and Resident Welfare Associations (RWAs) navigate winter smog and urban air pollution using **real-time verified telemetry**, **deterministic CPCB/GHG calculations**, **state- and city-reactive atmospheric backdrops**, and **Google Gemini 3.8 Flash** personalization.

---

## Chosen Vertical & Target Personas

**Vertical:** Multi-Generational Urban Indian Household & Daily Commuter Copilot

The application adapts its exposure thresholds, scheduling, indoor air quality (IAQ) interventions, and emission metrics across four personas:

1. **Daily Commuter** (`commuter`) — evaluates modal shift (Private Car / Two-Wheeler → Metro / Rail), quantifying CO₂e avoided (`kg/day`) and inhaled PM2.5 reduction.
2. **Family with Young Children** (`family`) — prioritizes school-commute timing, children's outdoor activity safety thresholds, and household ventilation hygiene.
3. **Senior / Asthmatic Member** (`senior`) — tightens CPCB sensitivity advisories (e.g., reliever inhaler reminders, sealed-window schedules, non-commuter indoor protection).
4. **RWA / Community Coordinator** (`community`) — scales recommendations to society/neighborhood actions (zero biomass/leaf burning patrols, pooled carpool shuttles, road dust suppression).

---

## Approach & Logic

### 1. Grounded Telemetry (Never LLM-Hallucinated)
AI models never generate or alter air quality readings. All pollutant concentrations and weather data are fetched live on the server via `/api/air-quality` and `/api/plan` from **Open-Meteo APIs** (covering all Indian cities + browser geolocation, zero third-party AQ API key required):
- **Open-Meteo Geocoding API** (`countryCode=IN`) resolves Indian city names and powers autocomplete (`/api/geocode`).
- **Open-Meteo Air Quality API** retrieves live PM2.5, PM10, NO₂, SO₂, O₃, CO, and 48-hour hourly forecasts in `Asia/Kolkata` (IST).
- **Open-Meteo Weather Forecast API** retrieves temperature, relative humidity, and current/hourly wind speed (`km/h`).

### 2. Deterministic Domain Engines
Before calling Gemini, server-side TypeScript modules compute verifiable metrics:
- **CPCB Indian NAQI Calculator** ([`src/lib/aqi/cpcbNaqi.ts`](src/lib/aqi/cpcbNaqi.ts)): Computes official Central Pollution Control Board sub-indices for PM2.5, PM10, NO₂, SO₂, O₃, and CO, derives the dominant pollutant, CPCB category (`Good` through `Severe`), color/emoji/text badge, and sensitivity-aware health advisory.
- **Diurnal Clean-Air Window Finder** ([`src/lib/aqi/diurnalWindow.ts`](src/lib/aqi/diurnalWindow.ts)): Scans upcoming 48-hour IST hourly forecasts to identify the top 3 non-overlapping 2-hour windows with lowest PM2.5 (tie-breaking on higher wind dispersion) for safe cross-ventilation or essential errands.
- **Quantified Impact Engine** ([`src/lib/aqi/impactCalculator.ts`](src/lib/aqi/impactCalculator.ts)): Uses India GHG Protocol emission factors (`0.192 kg CO₂e/km` petrol car vs `0.019 kg CO₂e/km` metro), modal PM2.5 inhalation factors, annual mature Indian tree sequestration (`21.77 kg CO₂/yr`), and ASHRAE 5 ACH purifier CADR sizing `(Area × 9ft × 5) / 60`.
- **Deterministic Fallback Planner** ([`src/lib/aqi/deterministicPlan.ts`](src/lib/aqi/deterministicPlan.ts)): Guarantees a complete 3-pillar plan even if `GEMINI_API_KEY` is omitted or upstream Gemini calls fail.

### 3. GenAI Personalization Layer (`@google/genai` + `gemini-3.8-flash`)
- Uses the Interactions API (`client.interactions.create`) with strict JSON Schema enforcement (`response_format: { type: 'text', mime_type: 'application/json', schema }`) in `/api/plan`, plus automatic multi-model failover (`gemini-3.8-flash` → `gemini-3.5-flash-lite` → `gemini-3.1-flash-lite`) against transient upstream spikes.
- Response JSON is runtime-validated via Zod (`AIPlanResponseSchema`), and the server forcefully re-applies deterministic `co2eSavedKgPerDay`, `pm25ReductionPercent`, and `treeEquivalent` values so the LLM can never alter calculated numbers.
- Multi-turn contextual Q&A in `/api/chat` uses `previous_interaction_id` grounded exclusively in the active city's real-time telemetry.

### 4. City, State & AQI-Reactive Atmospheric Experience
- Dedicated fine-line vector monuments, minimalist city selector icons, and regional biome palettes cover **all 28 Indian States, 8 Union Territories, and major cities** (`src/components/CityLandmarks.tsx`), paired with dynamic AQI-reactive cloud/smog backdrops, dust motes, and wind streamlines (`src/components/CityAtmosphere.tsx`).
- Canonical Indian state-to-capital mapping (`src/lib/aqi/providers/openMeteo.ts`) resolves both city searches and state-level queries reliably.

---

## How the Solution Works

```text
[User City / Preset / GPS]
          │
          ▼
  GET /api/air-quality  ──► Open-Meteo (Geocoding + AQ + Weather in parallel, 10m TTL cache)
          │
          ├──► CPCB NAQI Engine (sub-indices, category, dominant pollutant)
          └──► Diurnal Window Scanner (upcoming 48h IST lowest-PM2.5 slots)
          │
          ▼
  POST /api/plan ──► Impact Calculator (CO₂e, PM2.5 µg/day, CADR CFM)
          │
          ├──(GEMINI_API_KEY present)──► Gemini 3.8 Flash (Structured JSON) ──► Zod Validate + Lock Impact Metrics
          └──(No key / error)──────────► Deterministic Physics-Engine Plan
          │
          ▼
  UI Dashboard + 48h SVG Chart + 3-Pillar Cards (Morning/Afternoon/Evening + IAQ Hacks + Commute Shift)
          │
          ▼
  POST /api/chat ──► Stateful Follow-up Q&A grounded in live AQI telemetry
```

### Challenge Pillars Covered
1. **Low-Emission Daily Routines:** Morning / Afternoon / Evening action cards timed to upcoming clean-air windows with explicit "Recommended" and "Avoid" guidance.
2. **Indoor Air Quality (IAQ) Hacks:** Cost-tiered guidance (`Free` → `DIY` → `Appliance`), including timed cross-ventilation, Indian cooking exhaust discipline, wet mopping, DIY MERV-13/HEPA box-fan scrubbers, draft sealing, and CADR-matched filtration.
3. **Sustainable Alternatives + Quantified Impact:** Modal shift and community/household mitigation cards showing daily `kg CO₂e` saved, `% PM2.5` exposure drop, annual tree equivalents, and scientific justification.

---

## Sample Inputs for Evaluators (`sample_inputs`)

The UI includes **1-Click Evaluator Presets** at the top of Step 2 (`PersonaSelector`) to inspect all four verticals immediately:

| Preset Button | City | Persona & Parameters | Expected Behaviour |
|---|---|---|---|
| **Delhi Commuter (Car)** | `Delhi` | `commuter`, Petrol Car, 15 km one-way, 500 sq ft, 2 rooms | Recommends Metro shift (~`5.19 kg CO₂e/day` saved), CADR sizing (`188 CFM`), high-AQI N95 & sealed-window schedule. |
| **Mumbai Family** | `Mumbai` | `family`, Two-Wheeler, 8 km, young children, 650 sq ft, 3 rooms | Highlights elevated two-wheeler exhaust dose (`PM2.5 exposure reduction` ~79%), school commute timing, kids' outdoor safety. |
| **Patna Senior (Asthma)** | `Patna` | `senior`, `none` daily commute, senior + asthmatic member, 400 sq ft | Triggers asthma-specific CPCB alerts, avoids recommending non-existent car commute, focuses on indoor shielding & purifier sizing. |
| **Bengaluru RWA** | `Bengaluru` | `community`, 1200 sq ft, 5 rooms | Scales alternative to 25-household RWA carpool shuttles + zero leaf-burning drive, quantifying neighborhood CO₂e savings. |

API test payload example (`POST /api/plan`):
```json
{
  "city": "Delhi",
  "persona": {
    "type": "commuter",
    "commuteMode": "car",
    "commuteDistanceKm": 15,
    "homeSizeSqft": 500,
    "roomCount": 2,
    "hasAirPurifier": false
  }
}
```

---

## Accessibility & Security Highlights
- **Accessibility:** Keyboard-accessible controls, skip-to-content link, `aria-live="polite"` telemetry updates, color + emoji + text CPCB indicators (never color alone), WCAG AA contrast badges, bilingual English / Hindi (`EN` / `हिं`) UI toggle, `prefers-reduced-motion` support, and Web Speech API "Read Full Plan" audio playback.
- **Security:** `GEMINI_API_KEY` stays strictly server-side; Zod input & LLM output schema validation; bounded per-IP rate limiting; delimited `<user_query>` / `<city_input>` prompt-injection guards; upstream `8s` timeouts; CSP, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and `Referrer-Policy` headers in `next.config.ts`.

---

## Assumptions Made
1. **Default ceiling height (9 ft) & target air changes (5 ACH):** CADR sizing assumes standard urban Indian residential rooms (`250 sq ft/room` default) with 9-foot ceilings.
2. **24h CPCB breakpoint application:** Current hourly Open-Meteo pollutant readings are mapped onto CPCB NAQI sub-index tables for responsive real-time consumer advisories.
3. **India Emission Factors:** Modal CO₂e calculations assume `0.192 kg CO₂e/km` (petrol car), `0.08 kg CO₂e/km` (petrol two-wheeler), and `0.019 kg CO₂e/km` (urban metro rail) across round-trip daily distance.
4. **Resilient Fallback:** Without `GEMINI_API_KEY`, `/api/plan` and `/api/chat` operate cleanly in deterministic mode (`confidence: "deterministic"`) so evaluators can test the entire platform offline from LLM quotas.

---

## Local Setup

```bash
npm install
cp .env.example .env.local
# Add your Gemini API key from https://aistudio.google.com/apikey to .env.local:
# GEMINI_API_KEY=your_key_here

npm run dev
```

### Verification Commands
```bash
npx tsc --noEmit
npm run lint
npm run test   # 6 Vitest suites, 42 automated tests
npm run build
```
