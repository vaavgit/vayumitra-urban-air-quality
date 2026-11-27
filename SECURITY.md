# Security Architecture — VayuMitra

VayuMitra applies defense-in-depth across server API routes, HTTP headers, LLM prompt boundaries, and third-party telemetry fetching.

## 1. Credential Custody
- `GEMINI_API_KEY` is read exclusively inside Next.js Route Handlers (`/api/plan`, `/api/chat`) on the server (`process.env.GEMINI_API_KEY`).
- Zero secret values or API keys are exposed via `NEXT_PUBLIC_*` client bundles.
- `.env*` files are excluded in `.gitignore`, with sanitized defaults documented in `.env.example`.

## 2. HTTP Security Headers (`next.config.ts`)
- `poweredByHeader: false` prevents framework fingerprinting (`X-Powered-By` stripped).
- `Content-Security-Policy`: restricts `default-src 'self'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `frame-ancestors 'none'`, `connect-src 'self'`, `img-src 'self' data:`, and `upgrade-insecure-requests` in production.
- `X-Frame-Options: DENY` prevents clickjacking.
- `X-Content-Type-Options: nosniff` prevents MIME confusion.
- `Referrer-Policy: strict-origin-when-cross-origin` limits URL leakage.
- `Cross-Origin-Opener-Policy: same-origin` & `Cross-Origin-Resource-Policy: same-origin`.
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`.
- `Permissions-Policy: camera=(), microphone=(), geolocation=(self)`.

## 3. API Input Validation, Rate Limiting & Prompt Hardening
- **32 KB JSON Payload Cap (`parseJsonBody`):** Requests exceeding `32,768` bytes reject early with `413 Payload Too Large`; malformed JSON returns `400`.
- **Zod Runtime Validation (`src/lib/validation.ts`):** All inputs (`city`, `lat`/`lon`, `persona`, `message`) enforce strict length, enum, and coordinate bounds (`[-90, 90]`, `[-180, 180]`), alongside LLM output validation (`AIPlanResponseSchema`).
- **Bounded Per-IP Rate Limiting (`src/lib/rateLimit.ts`):** Protects `/api/air-quality` (20 req/min), `/api/plan` (12 req/min), `/api/chat` (20 req/min), and `/api/geocode` (30 req/min) using bounded maps (`1,000` entry ceiling) and trusted Vercel forwarding headers.
- **Prompt Injection Defense (`sanitizePromptInput`):** Strips `<`, `>`, and ASCII control characters from user messages and city labels prior to wrapping in delimited `<user_query>` / `<city_input>` blocks.
- **Non-Reflecting 404 Errors & CWE-209 Hygiene:** Error responses never echo raw user HTML/script strings back to callers.
- **Server-Side Metric Locking:** `co2eSavedKgPerDay`, `pm25ReductionPercent`, and `treeEquivalent` are overwritten server-side from deterministic India GHG formulas after Gemini responds.
