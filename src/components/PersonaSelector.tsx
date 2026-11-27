"use client";

import { memo } from "react";
import type { PersonaConfig, Persona } from "@/lib/types";

interface PersonaSelectorProps {
  onSelect: (config: PersonaConfig) => void;
  selected: PersonaConfig | null;
  onPresetLoad: (city: string, persona: PersonaConfig) => void;
}

const PERSONAS: Array<{
  type: Persona;
  icon: string;
  label: string;
  desc: string;
  tint: string;
  defaults: Omit<PersonaConfig, "type">;
}> = [
  {
    type: "commuter",
    icon: "🚗",
    label: "Daily Commuter",
    desc: "Office-goer with regular car or two-wheeler commute",
    tint: "from-sky-50/90 to-white",
    defaults: { commuteMode: "car", commuteDistanceKm: 15, homeSizeSqft: 500, roomCount: 2 },
  },
  {
    type: "family",
    icon: "👨‍👩‍👧",
    label: "Family with Children",
    desc: "Household with young kids needing school-safe routines",
    tint: "from-rose-50/85 to-white",
    defaults: { hasYoungChildren: true, commuteMode: "car", commuteDistanceKm: 10, homeSizeSqft: 800, roomCount: 3 },
  },
  {
    type: "senior",
    icon: "🧓",
    label: "Senior / Asthmatic",
    desc: "Elderly or health-sensitive member needing strict protection",
    tint: "from-amber-50/85 to-white",
    defaults: { commuteMode: "none", hasSeniorMember: true, hasAsthmaticMember: true, homeSizeSqft: 400, roomCount: 2 },
  },
  {
    type: "community",
    icon: "🏘️",
    label: "RWA / Community",
    desc: "Society coordinator planning neighborhood clean-air actions",
    tint: "from-emerald-50/85 to-white",
    defaults: { homeSizeSqft: 1200, roomCount: 5 },
  },
];

const EVALUATOR_PRESETS: Array<{ label: string; city: string; emoji: string; persona: PersonaConfig }> = [
  {
    label: "Delhi Commuter (Car)",
    emoji: "🚗",
    city: "Delhi",
    persona: { type: "commuter", commuteMode: "car", commuteDistanceKm: 15, homeSizeSqft: 500, roomCount: 2 },
  },
  {
    label: "Mumbai Family",
    emoji: "👨‍👩‍👧",
    city: "Mumbai",
    persona: { type: "family", hasYoungChildren: true, commuteMode: "two_wheeler", commuteDistanceKm: 8, homeSizeSqft: 650, roomCount: 3 },
  },
  {
    label: "Patna Senior (Asthma)",
    emoji: "🧓",
    city: "Patna",
    persona: { type: "senior", commuteMode: "none", hasSeniorMember: true, hasAsthmaticMember: true, homeSizeSqft: 400, roomCount: 2 },
  },
  {
    label: "Bengaluru RWA",
    emoji: "🏘️",
    city: "Bengaluru",
    persona: { type: "community", homeSizeSqft: 1200, roomCount: 5 },
  },
];

/**
 * Interactive persona and household lifestyle configurator with 1-click evaluator presets
 * (`Delhi Commuter`, `Mumbai Family`, `Patna Senior`, `Bengaluru RWA`).
 */
const PersonaSelector = memo(function PersonaSelector({ onSelect, selected, onPresetLoad }: PersonaSelectorProps) {
  const handlePersonaClick = (p: (typeof PERSONAS)[0]) => {
    onSelect({ type: p.type, ...p.defaults });
  };

  const handleFieldChange = (key: keyof PersonaConfig, value: unknown) => {
    if (!selected) return;
    onSelect({ ...selected, [key]: value });
  };

  return (
    <div className="space-y-4">
      {/* Evaluator Presets */}
      <div className="rounded-2xl border border-amber-200/90 bg-amber-50/80 backdrop-blur-md p-4 shadow-2xs">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="text-base" aria-hidden="true">🎯</span>
          <span className="text-sm font-bold text-amber-950">1-Click Evaluator Presets</span>
          <span className="text-xs text-amber-900 font-normal">— loads city telemetry + tailored action plan</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {EVALUATOR_PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => onPresetLoad(p.city, p.persona)}
              className="flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl border border-amber-300 bg-white/90 text-amber-950 hover:bg-amber-100 hover:border-amber-400 transition-transform hover:scale-[1.02] active:scale-95 shadow-2xs"
              aria-label={`Load preset: ${p.label}`}
            >
              <span aria-hidden="true">{p.emoji}</span>
              <span>{p.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Persona Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3" role="group" aria-label="Household profile types">
        {PERSONAS.map((p) => {
          const isSelected = selected?.type === p.type;
          return (
            <button
              key={p.type}
              type="button"
              onClick={() => handlePersonaClick(p)}
              className={`relative w-full text-left rounded-2xl border p-4 transition-colors duration-200 bg-gradient-to-br ${p.tint} backdrop-blur-md ${
                isSelected
                  ? "border-slate-900 ring-2 ring-slate-900/10 shadow-md"
                  : "border-slate-200/90 hover:border-slate-400 hover:shadow-sm"
              }`}
              aria-pressed={isSelected}
              aria-label={`Select persona: ${p.label}`}
            >
              <div className="text-2xl mb-2" aria-hidden="true">{p.icon}</div>
              <div className="font-bold text-sm text-slate-900 mb-1">{p.label}</div>
              <div className="text-xs text-slate-600 leading-snug">{p.desc}</div>
              {isSelected && (
                <div className="mt-2.5 flex items-center gap-1 text-slate-900 text-xs font-bold">
                  <svg className="w-3.5 h-3.5 text-emerald-700" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Selected
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Customize Profile Form */}
      {selected && (
        <div className="glass-card p-5 animate-fade-in">
          <div className="text-xs font-bold text-slate-600 uppercase tracking-widest mb-4 flex items-center gap-2">
            <svg className="w-3.5 h-3.5 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
              />
            </svg>
            Customize Household &amp; Lifestyle
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs text-slate-700 font-semibold">Commute mode</span>
              <select
                value={selected.commuteMode || (selected.type === "senior" ? "none" : "car")}
                onChange={(e) => handleFieldChange("commuteMode", e.target.value)}
                className="text-sm bg-white border border-slate-200 text-slate-900 rounded-xl px-3 py-2 focus:ring-2 focus:ring-slate-900/20 focus:border-slate-900 focus:outline-none transition-colors"
                aria-label="Commute mode"
              >
                <option value="car">Private Car (Petrol)</option>
                <option value="two_wheeler">Two-Wheeler</option>
                <option value="metro">Metro / Rail</option>
                <option value="bus">City Bus</option>
                <option value="cycle">Cycling</option>
                <option value="walk">Walking</option>
                <option value="none">No Daily Commute / Indoors</option>
              </select>
            </label>

            {selected.commuteMode !== "none" && (
              <label className="flex flex-col gap-1.5">
                <span className="text-xs text-slate-700 font-semibold">One-way distance (km)</span>
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={selected.commuteDistanceKm ?? 10}
                  onChange={(e) => handleFieldChange("commuteDistanceKm", Math.max(1, Number(e.target.value) || 1))}
                  className="text-sm bg-white border border-slate-200 text-slate-900 rounded-xl px-3 py-2 focus:ring-2 focus:ring-slate-900/20 focus:border-slate-900 focus:outline-none transition-colors"
                  aria-label="Commute distance in kilometers"
                />
              </label>
            )}

            <label className="flex flex-col gap-1.5">
              <span className="text-xs text-slate-700 font-semibold">Home size (sq ft)</span>
              <input
                type="number"
                min="100"
                max="5000"
                value={selected.homeSizeSqft ?? 500}
                onChange={(e) => handleFieldChange("homeSizeSqft", Math.max(100, Number(e.target.value) || 100))}
                className="text-sm bg-white border border-slate-200 text-slate-900 rounded-xl px-3 py-2 focus:ring-2 focus:ring-slate-900/20 focus:border-slate-900 focus:outline-none transition-colors"
                aria-label="Home size in square feet"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs text-slate-700 font-semibold">No. of rooms</span>
              <input
                type="number"
                min="1"
                max="20"
                value={selected.roomCount ?? 3}
                onChange={(e) => handleFieldChange("roomCount", Math.max(1, Number(e.target.value) || 1))}
                className="text-sm bg-white border border-slate-200 text-slate-900 rounded-xl px-3 py-2 focus:ring-2 focus:ring-slate-900/20 focus:border-slate-900 focus:outline-none transition-colors"
                aria-label="Number of rooms"
              />
            </label>

            <div className="flex flex-col gap-2 col-span-2 md:col-span-2">
              <span className="text-xs text-slate-700 font-semibold">Household sensitivities &amp; equipment</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  { key: "hasYoungChildren", label: "Young children", icon: "👶" },
                  { key: "hasSeniorMember", label: "Senior member (60+)", icon: "🧓" },
                  { key: "hasAsthmaticMember", label: "Asthmatic member", icon: "😮‍💨" },
                  { key: "hasAirPurifier", label: "Has air purifier", icon: "💨" },
                ].map(({ key, label, icon }) => {
                  const checked = Boolean(selected[key as keyof PersonaConfig]);
                  return (
                    <label key={key} className="flex items-center gap-2.5 text-sm text-slate-800 cursor-pointer group select-none">
                      <div
                        className={`relative w-4 h-4 rounded border flex items-center justify-center transition-colors group-focus-within:ring-2 group-focus-within:ring-slate-900/35 ${
                          checked ? "bg-slate-900 border-slate-900" : "bg-white border-slate-300 group-hover:border-slate-500"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) => handleFieldChange(key as keyof PersonaConfig, e.target.checked)}
                          className="sr-only"
                        />
                        {checked && (
                          <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        )}
                      </div>
                      <span aria-hidden="true">{icon}</span>
                      <span>{label}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
});

export default PersonaSelector;
