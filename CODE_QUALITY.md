# Code Quality & Modular Architecture — VayuMitra

## 1. Layer Separation

```text
src/
├── app/
│   ├── api/                 # Next.js Route Handlers (air-quality, plan, chat, geocode)
│   ├── globals.css          # Light sky design tokens, high-contrast & reduced-motion utilities
│   ├── layout.tsx           # Root HTML document + skip-to-main navigation link
│   └── page.tsx             # Lean orchestrator connecting hooks and UI sections
├── components/              # React.memo presentation & interactive panels
│   ├── AppHeader.tsx        # Adaptive header, telemetry refresh, A11y mode, EN/हिं toggle
│   ├── AppFooter.tsx        # Data attribution, safety disclaimers & standards
│   ├── CitySearchBar.tsx    # WAI-ARIA 1.2 combobox, quick city landmarks, geolocation
│   ├── CityAtmosphere.tsx   # next/image sky backdrop, biome wash, mist & wind streamlines
│   ├── CityLandmarks.tsx    # LandmarkIcon & MonumentBackdrop SVG shells
│   ├── AQIDashboard.tsx     # CPCB NAQI ring gauge, thermal inversion risk, pollutants & .sr-only twin
│   ├── PM25Chart.tsx        # Keyboard-navigable 48h SVG trend + .sr-only twin
│   ├── DiurnalWindows.tsx   # Top 3 upcoming clean-air ventilation slots
│   ├── PersonaSelector.tsx  # 4 household profiles + 1-click evaluator presets
│   ├── CADRCalculator.tsx   # Interactive ASHRAE 5 ACH room purifier CADR slider tool
│   ├── PlanCards.tsx        # WAI-ARIA routine tabs, 8-mode transit matrix, IAQ hacks & TTS
│   └── ChatPanel.tsx        # Modal Q&A dialog (focus trap, Escape close, live log)
├── hooks/                   # Custom stateful hooks (useAQData with AbortController, usePlan, useChat)
└── lib/
    ├── aqi/                 # Pure domain logic & Open-Meteo provider (CPCB NAQI, Diurnal, Impact/CADR, Deterministic)
    ├── landmarks/           # Regional Indian monument SVG catalogs & pure city/state resolver
    ├── apiHelpers.ts        # Prompt sanitization, 32 KB JSON guard, rate-limit guard
    ├── geminiClient.ts      # Multi-model Interactions API failover chain
    ├── i18n.ts              # Bilingual English / Hindi dictionary
    ├── rateLimit.ts         # Bounded per-IP sliding-window limiter
    └── validation.ts        # Strict Zod schemas
```

## 2. Compiler & Linter Strictness
- `tsconfig.json` enforces `strict: true`, `noImplicitAny: true`, `strictNullChecks: true`, `noUnusedLocals: true`, `noUnusedParameters: true`, and `noFallthroughCasesInSwitch: true`.
- `eslint .` passes with **0 errors, 0 warnings, and 0 rule suppressions** across all `.ts` and `.tsx` files.
- Continuous integration (`.github/workflows/ci.yml`) validates TypeScript, ESLint, Vitest, and Next.js production builds on every push and pull request.
