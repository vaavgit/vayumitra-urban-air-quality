"use client";

import { memo, useState, useRef, useEffect } from "react";
import { CITY_LANDMARKS, LandmarkIcon, QUICK_CITY_ORDER } from "@/components/CityLandmarks";
import type { GeoLocation } from "@/lib/types";
import type { UIStrings } from "@/lib/i18n";

interface CitySearchBarProps {
  t: UIStrings;
  cityInput: string;
  activeCity: string;
  aqLoading: boolean;
  errorMessage: string | null;
  suggestions: GeoLocation[];
  showSuggestions: boolean;
  onCityInputChange: (value: string) => void;
  onShowSuggestionsChange: (show: boolean) => void;
  onQuickCitySelect: (city: string) => void;
  onSearch: (selected?: GeoLocation) => void;
  onGeolocate: () => void;
}

const LISTBOX_ID = "city-suggestions-listbox";

/**
 * Landmark quick-select strip and WAI-ARIA 1.2 accessible combobox search bar with
 * keyboard navigation (`ArrowUp`/`ArrowDown`/`Enter`/`Escape`) and GPS geolocation trigger.
 */
const CitySearchBar = memo(function CitySearchBar({
  t,
  cityInput,
  activeCity,
  aqLoading,
  errorMessage,
  suggestions,
  showSuggestions,
  onCityInputChange,
  onShowSuggestionsChange,
  onQuickCitySelect,
  onSearch,
  onGeolocate,
}: CitySearchBarProps) {
  const searchBoxRef = useRef<HTMLDivElement>(null);
  const [activeOptionIdx, setActiveOptionIdx] = useState<number>(-1);

  const isListboxOpen =
    showSuggestions &&
    cityInput.trim().length >= 2 &&
    cityInput.trim().toLowerCase() !== activeCity.toLowerCase() &&
    suggestions.length > 0;

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        onShowSuggestionsChange(false);
        setActiveOptionIdx(-1);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [onShowSuggestionsChange]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown" && isListboxOpen) {
      e.preventDefault();
      setActiveOptionIdx((prev) => (prev + 1) % suggestions.length);
      return;
    }
    if (e.key === "ArrowUp" && isListboxOpen) {
      e.preventDefault();
      setActiveOptionIdx((prev) => (prev <= 0 ? suggestions.length - 1 : prev - 1));
      return;
    }
    if (e.key === "Enter") {
      if (isListboxOpen && activeOptionIdx >= 0 && suggestions[activeOptionIdx]) {
        e.preventDefault();
        onSearch(suggestions[activeOptionIdx]);
        setActiveOptionIdx(-1);
        return;
      }
      onSearch();
      setActiveOptionIdx(-1);
      return;
    }
    if (e.key === "Escape") {
      onShowSuggestionsChange(false);
      setActiveOptionIdx(-1);
    }
  };

  return (
    <section aria-labelledby="step1-heading" className="space-y-2">
      <h2 id="step1-heading" className="sr-only">
        Step 1: Choose your Indian city
      </h2>

      {/* Centered Landmark Quick-Select Icons */}
      <div className="max-w-3xl mx-auto grid grid-cols-4 sm:grid-cols-8 gap-1.5 sm:gap-2">
        {QUICK_CITY_ORDER.map((cityKey) => {
          const spec = CITY_LANDMARKS[cityKey];
          const isSelected = activeCity.toLowerCase() === cityKey.toLowerCase();
          return (
            <button
              key={cityKey}
              type="button"
              onClick={() => {
                setActiveOptionIdx(-1);
                onQuickCitySelect(cityKey);
              }}
              title={`${spec.cityLabel} (${spec.monumentName})`}
              className={`group flex flex-col items-center justify-center gap-0.5 px-1.5 py-1.5 rounded-xl border-2 transition-transform hover:-translate-y-0.5 active:scale-95 ${
                isSelected
                  ? "bg-stone-200/55 backdrop-blur-md border-slate-700/80 text-slate-950 shadow-sm"
                  : "bg-transparent border-transparent text-slate-700 hover:bg-white/55 hover:border-slate-300/70 hover:text-slate-950"
              }`}
              aria-pressed={isSelected}
            >
              <div className="w-9 h-6 sm:w-10 sm:h-7 transition-transform group-hover:scale-105">
                <LandmarkIcon
                  city={cityKey}
                  stroke={isSelected ? "#0f172a" : "#334155"}
                  strokeWidth={isSelected ? 1.85 : 1.5}
                />
              </div>
              <span className={`text-[11px] font-semibold tracking-tight ${isSelected ? "text-slate-950" : "text-slate-800"}`}>
                {cityKey}
              </span>
            </button>
          );
        })}
      </div>

      {/* Centered Combobox Search Bar */}
      <div className="relative max-w-2xl mx-auto" ref={searchBoxRef}>
        <div className="flex flex-col sm:flex-row gap-1.5 search-glow rounded-2xl bg-white/88 backdrop-blur-md border border-white/90 p-1 shadow-md">
          <div className="relative flex-1">
            <svg
              className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              role="combobox"
              value={cityInput}
              onChange={(e) => {
                onCityInputChange(e.target.value);
                setActiveOptionIdx(-1);
              }}
              onFocus={() => onShowSuggestionsChange(true)}
              onKeyDown={handleInputKeyDown}
              placeholder={t.cityPlaceholder}
              className="w-full bg-transparent text-slate-900 placeholder:text-slate-500 rounded-xl pl-10 pr-4 py-2 text-sm font-medium focus:outline-none"
              aria-label="City or state name in India"
              aria-autocomplete="list"
              aria-expanded={isListboxOpen}
              aria-controls={LISTBOX_ID}
              aria-activedescendant={
                isListboxOpen && activeOptionIdx >= 0 ? `city-option-${activeOptionIdx}` : undefined
              }
            />
          </div>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => onSearch()}
              disabled={aqLoading}
              className="bg-slate-900 hover:bg-slate-800 text-white rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors disabled:opacity-60 active:scale-95 whitespace-nowrap shadow-xs"
              aria-label="Search for air quality"
            >
              {aqLoading ? (
                <span className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" aria-hidden="true" />
                  Loading…
                </span>
              ) : (
                t.searchBtn
              )}
            </button>
            <button
              type="button"
              onClick={onGeolocate}
              className="bg-slate-100/90 hover:bg-slate-200/80 border border-slate-200 text-slate-800 rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold transition-colors active:scale-95 whitespace-nowrap inline-flex items-center gap-1"
              aria-label="Use my current location"
            >
              <span aria-hidden="true">📍</span>
              <span>{t.geoBtn}</span>
            </button>
          </div>
        </div>

        {isListboxOpen && (
          <div
            id={LISTBOX_ID}
            role="listbox"
            aria-label="Matching Indian cities"
            className="absolute left-0 right-0 mt-2 bg-white/95 backdrop-blur-xl border border-slate-200 rounded-2xl shadow-xl z-20 max-h-60 overflow-y-auto"
          >
            {suggestions.map((loc, idx) => {
              const isHighlighted = activeOptionIdx === idx;
              return (
                <button
                  key={`${loc.latitude}-${loc.longitude}-${idx}`}
                  id={`city-option-${idx}`}
                  type="button"
                  role="option"
                  aria-selected={isHighlighted}
                  onClick={() => {
                    setActiveOptionIdx(-1);
                    onSearch(loc);
                  }}
                  className={`w-full text-left px-4 py-3 text-sm text-slate-700 border-b last:border-b-0 border-slate-100 transition-colors flex items-center gap-2 ${
                    isHighlighted ? "bg-slate-100 text-slate-950" : "hover:bg-slate-50"
                  }`}
                >
                  <span className="text-slate-500" aria-hidden="true">
                    📍
                  </span>
                  <strong className="text-slate-900">{loc.name}</strong>
                  {loc.state ? <span className="text-slate-600">, {loc.state}</span> : null}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {errorMessage && (
        <div
          className="mt-3 max-w-2xl mx-auto text-rose-800 text-sm bg-rose-50 border border-rose-200 rounded-xl px-4 py-3 flex items-center gap-2"
          role="alert"
        >
          <span className="text-rose-600" aria-hidden="true">
            ⚠
          </span>
          <span>{errorMessage}</span>
        </div>
      )}
    </section>
  );
});

export default CitySearchBar;
