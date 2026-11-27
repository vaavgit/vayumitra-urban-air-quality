"use client";

import { memo } from "react";
import type { Language, UIStrings } from "@/lib/i18n";

export type AccessibilityMode = "standard" | "high-contrast" | "reduced-motion";

interface AppHeaderProps {
  t: UIStrings;
  lang: Language;
  a11yMode: AccessibilityMode;
  isScrolled: boolean;
  hasAQResult: boolean;
  onRefresh: () => void;
  onLanguageChange: (lang: Language) => void;
  onA11yModeChange: (mode: AccessibilityMode) => void;
}

/**
 * Sticky top navigation bar that blends into the sky at scroll 0 and gains
 * frosted glass elevation while scrolling, exposing telemetry refresh, accessibility mode,
 * and EN/हिं language controls.
 */
const AppHeader = memo(function AppHeader({
  t,
  lang,
  a11yMode,
  isScrolled,
  hasAQResult,
  onRefresh,
  onLanguageChange,
  onA11yModeChange,
}: AppHeaderProps) {
  return (
    <header
      className={`sticky top-0 z-30 border-b transition-colors duration-300 ${
        isScrolled
          ? "border-slate-900/10 bg-white/80 backdrop-blur-xl shadow-2xs"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 py-1.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="text-xl animate-float inline-block shrink-0" aria-hidden="true">
            🌿
          </span>
          <div className="min-w-0">
            <h1 className="text-base sm:text-lg font-extrabold text-slate-900 leading-none tracking-tight">
              {t.title}
            </h1>
            <p className="text-[10px] sm:text-[11px] text-slate-700 font-medium mt-0.5 truncate">
              {t.tagline}
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 ml-2 bg-emerald-50/90 backdrop-blur-sm border border-emerald-200/80 px-2 py-0.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
            <span className="text-[10px] text-emerald-900 font-semibold">Live Telemetry</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {hasAQResult && (
            <button
              type="button"
              onClick={onRefresh}
              className="flex items-center gap-1.5 text-xs text-slate-800 hover:text-slate-950 border border-white/80 hover:border-slate-300 bg-white/80 backdrop-blur-md rounded-full px-3 py-1 transition-colors font-medium shadow-2xs"
              aria-label="Refresh air quality data"
            >
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
              <span className="hidden sm:inline">{t.refreshBtn}</span>
            </button>
          )}

          <div className="hidden md:flex items-center bg-white/75 backdrop-blur-md border border-white/80 rounded-full px-2 py-0.5 shadow-2xs">
            <label htmlFor="a11y-mode-select" className="sr-only">
              Accessibility display mode
            </label>
            <select
              id="a11y-mode-select"
              value={a11yMode}
              onChange={(e) => onA11yModeChange(e.target.value as AccessibilityMode)}
              className="bg-transparent text-xs font-semibold text-slate-800 py-0.5 focus:outline-none cursor-pointer"
              aria-label="Accessibility display mode"
            >
              <option value="standard">Default View</option>
              <option value="high-contrast">High Contrast</option>
              <option value="reduced-motion">Reduced Motion</option>
            </select>
          </div>

          <div
            className="flex items-center gap-0.5 bg-white/75 backdrop-blur-md border border-white/80 rounded-full p-0.5 shadow-2xs"
            role="group"
            aria-label="Language selector"
          >
            <button
              type="button"
              onClick={() => onLanguageChange("en")}
              className={`px-2.5 py-0.5 rounded-full text-xs font-semibold transition-colors ${
                lang === "en" ? "bg-slate-900 text-white shadow-xs" : "text-slate-700 hover:text-slate-950"
              }`}
              aria-pressed={lang === "en"}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange("hi")}
              className={`px-2.5 py-0.5 rounded-full text-xs font-semibold transition-colors ${
                lang === "hi" ? "bg-slate-900 text-white shadow-xs" : "text-slate-700 hover:text-slate-950"
              }`}
              aria-pressed={lang === "hi"}
            >
              हिं
            </button>
          </div>
        </div>
      </div>
    </header>
  );
});

export default AppHeader;
