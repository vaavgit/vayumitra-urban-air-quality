# Testing & Verification — VayuMitra

VayuMitra uses **Vitest v5.1.2** with **JSDOM**, **Testing Library (`@testing-library/react`, `@testing-library/jest-dom`)**, and `@vitest/coverage-v8`.

## 5-Tier Test Coverage Summary

Latest verified run (`npx vitest run --coverage`): **18 test files passed, 154/154 tests passing**, achieving **95.26% statements / 97.75% functions / 97.47% lines** across `src/lib/**/*.ts`, `src/hooks/**/*.ts`, and `src/app/api/**/*.ts`.

| Tier | Scope | Test Files | Highlights |
|---|---|---|---|
| **Tier 1: Domain & Security Unit Tests** | `src/lib/aqi/__tests__/`, `src/lib/__tests__/`, `src/lib/aqi/providers/__tests__/` | 14 files | Official CPCB breakpoints & clamping, 48h IST diurnal windows, India GHG modal shifts, ASHRAE 5 ACH CADR & thermal inversion math, deterministic plan fallback, Open-Meteo API/geocoding/cache TTL, Zod validation, bounded rate limiter, Gemini 3-model failover, XML prompt sanitization & 32 KB payload guard |
| **Tier 2: Custom React Hooks** | `src/hooks/__tests__/hooks.test.ts` | 1 file | `renderHook` tests for `useAQData` (city/location/external data/refresh/`AbortError` cancellation), `usePlan` (success/error), and `useChat` (stateful `interactionId` + clear) |
| **Tier 3: Component & WCAG Rendering** | `src/components/__tests__/rendering.test.tsx`, `cityLandmarks.test.ts` | 2 files | Semantic HTML landmarks (`banner`, `contentinfo`, `dialog`, `tablist`, `table`) and `.sr-only` structured text twins beside SVG gauges and charts across all 28 States & 8 UTs |
| **Tier 4: DOM & Keyboard Interactions** | `src/components/__tests__/interactions.test.tsx` | 1 file | Combobox `ArrowDown`/`Enter` navigation, `High Contrast` & EN/हिं toggles, chart `ArrowRight`/`End`/`Escape`, CADR slider recalculations, routine tab `ArrowRight` & TTS trigger, `ChatPanel` `Escape` dismissal |
| **Tier 5: Backend Route Handlers** | `src/app/api/__tests__/routes.test.ts` | 1 file (18 tests) | `/api/air-quality`, `/api/geocode`, `/api/plan`, and `/api/chat`: validation `400`, non-reflecting `404`, burst `429`, upstream `502`, Gemini `503` failover, deterministic metric locking, and prompt delimiter sanitization |

## Running Verification Locally

```bash
npx tsc --noEmit
npm run lint
npm run test
npm run test:coverage
npm run build
```
