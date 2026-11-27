# Accessibility Statement (WCAG 2.2 AA) — VayuMitra

VayuMitra is engineered to ensure urban air quality intelligence, forecasts, and daily routines are accessible across assistive technologies, keyboard-only workflows, and visual preferences.

## 1. Semantic Structure & Navigation
- **Landmarks:** Single `<header>`, `<main id="main-content" tabIndex={-1}>`, and `<footer>` landmarks with explicit accessible names.
- **Skip Navigation:** First focusable DOM element in `src/app/layout.tsx` jumps directly to `#main-content`.
- **Heading Hierarchy:** Continuous `<h1>` → `<h2>` → `<h3>` → `<h4>` outline across all UI states using screen-reader-only section headings (`sr-only`).

## 2. SVG Twin Representations (WCAG SC 1.1.1)
Visual charts and radial gauges are paired with structured `.sr-only` text descriptions while marking decorative SVG shapes `aria-hidden="true"`:
- **`AQIDashboard.tsx`:** Provides a hidden `aria-label="Air quality numerical summary"` readout containing NAQI score, CPCB category, dominant pollutant, `PM2.5`, `PM10`, `NO₂`, and dispersion risk.
- **`PM25Chart.tsx`:** Pairs the 48-hour SVG forecast with an `aria-label="48-hour PM2.5 forecast summary"` list covering peak, lowest, and optimal clean-air windows.

## 3. WAI-ARIA 1.2 Interactive Patterns
- **City Autocomplete Combobox (`CitySearchBar.tsx`):** `role="combobox"`, `aria-autocomplete="list"`, `aria-expanded`, `aria-controls`, `aria-activedescendant`, and `ArrowUp`/`ArrowDown`/`Enter`/`Escape` keyboard selection inside `role="listbox"` / `role="option"`.
- **Routine Tabs (`PlanCards.tsx`):** Full `role="tablist"` / `role="tab"` / `role="tabpanel"` linkages (`aria-controls`, `aria-labelledby`) with `ArrowLeft`/`ArrowRight` navigation.
- **Chat Modal Dialog (`ChatPanel.tsx`):** `role="dialog"` with `aria-modal="true"`, `Tab`/`Shift+Tab` focus trapping, `Escape` dismissal, focus restoration on close, `aria-live="polite"` log region, and screen-reader speaker prefixes.
- **Keyboard Chart Inspection (`PM25Chart.tsx`):** Interactive chart container supports `ArrowLeft`, `ArrowRight`, `Home`, `End`, and `Escape` with live status updates.

## 4. Visual Contrast, Motion & Assistive Controls
- **Display Mode Switcher (`AppHeader.tsx`):** Users can switch between `Default View`, `High Contrast`, and `Reduced Motion` (in addition to automatic `@media (prefers-reduced-motion: reduce)` CSS support).
- **Non-Color Coding:** Every CPCB NAQI category pairs color with emoji and explicit text labels (`Good` through `Severe`).
- **Bilingual & Audio Playback:** Supports English (`en`) / Hindi (`hi`) UI switching (`document.documentElement.lang` updated dynamically) and Web Speech API (`Read Full Plan`) narration.
