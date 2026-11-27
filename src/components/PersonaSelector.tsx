"use client";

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
  gradient: string;
  glow: string;
  defaults: Omit<PersonaConfig, "type">;
}> = [
  {
    type: "commuter",
    icon: "🚗",
    label: "Daily Commuter",
    desc: "Office-goer with regular car or two-wheeler commute",
    gradient: "from-blue-500/20 to-cyan-500/10",
    glow: "rgba(59,130,246,0.3)",
    defaults: { commuteMode: "car", commuteDistanceKm: 15, homeSizeSqft: 500, roomCount: 2 },
  },
  {
    type: "family",
    icon: "👨‍👩‍👧",
    label: "Family with Children",
    desc: "Household with young kids needing school-safe routines",
    gradient: "from-pink-500/20 to-rose-500/10",
    glow: "rgba(236,72,153,0.3)",
    defaults: { hasYoungChildren: true, commuteMode: "car", commuteDistanceKm: 10, homeSizeSqft: 800, roomCount: 3 },
  },
  {
    type: "senior",
    icon: "🧓",
    label: "Senior / Asthmatic",
    desc: "Elderly or health-sensitive member needing strict protection",
    gradient: "from-amber-500/20 to-yellow-500/10",
    glow: "rgba(245,158,11,0.3)",
    defaults: { commuteMode: "none", hasSeniorMember: true, hasAsthmaticMember: true, homeSizeSqft: 400, roomCount: 2 },
  },
  {
    type: "community",
    icon: "🏘️",
    label: "RWA / Community",
    desc: "Society coordinator planning neighborhood clean-air actions",
    gradient: "from-emerald-500/20 to-teal-500/10",
    glow: "rgba(16,185,129,0.3)",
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

export default function PersonaSelector({ onSelect, selected, onPresetLoad }: PersonaSelectorProps) {
  const handlePersonaClick = (p: (typeof PERSONAS)[0]) => {
    onSelect({ type: p.type, ...p.defaults });
  };

  const handleFieldChange = (key: keyof PersonaConfig, value: unknown) => {
    if (!selected) return;
    onSelect({ ...selected, [key]: value });
  };

  return (
    <section aria-label="Persona Selector" className="space-y-5">
      {/* Evaluator Presets */}
      <div
        className="relative rounded-2xl border border-amber-500/30 overflow-hidden"
        style={{ background: "linear-gradient(135deg, rgba(245,158,11,0.12), rgba(251,191,36,0.04))" }}
      >
        <div className="p-4">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-lg" aria-hidden="true">🎯</span>
            <span className="text-sm font-bold text-amber-200">1-Click Evaluator Presets</span>
            <span className="text-xs text-amber-300/80 font-normal">— loads city telemetry + tailored action plan</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {EVALUATOR_PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => onPresetLoad(p.city, p.persona)}
                className="flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl border border-amber-400/40 bg-amber-500/15 text-amber-100 hover:bg-amber-500/25 hover:border-amber-400/70 transition-all hover:scale-105 active:scale-95"
                aria-label={`Load preset: ${p.label}`}
              >
                <span aria-hidden="true">{p.emoji}</span>
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Persona Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {PERSONAS.map((p) => {
          const isSelected = selected?.type === p.type;
          return (
            <button
              key={p.type}
              type="button"
              onClick={() => handlePersonaClick(p)}
              className={`relative w-full text-left rounded-2xl border-2 p-4 transition-all duration-200 group overflow-hidden ${
                isSelected
                  ? "border-blue-400/80 shadow-lg"
                  : "border-white/10 hover:border-white/25 hover:shadow-md"
              }`}
              style={isSelected ? { boxShadow: `0 0 24px ${p.glow}` } : undefined}
              aria-pressed={isSelected}
              aria-label={`Select persona: ${p.label}`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${p.gradient} ${isSelected ? "opacity-100" : "opacity-55 group-hover:opacity-85"} transition-opacity`} />

              <div className="relative z-10">
                <div className="text-3xl mb-2" aria-hidden="true">{p.icon}</div>
                <div className="font-bold text-sm text-white mb-1">{p.label}</div>
                <div className="text-xs text-gray-300 leading-snug">{p.desc}</div>
                {isSelected && (
                  <div className="mt-2.5 flex items-center gap-1 text-blue-300 text-xs font-semibold">
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
                    Selected
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Customize Profile Form */}
      {selected && (
        <div className="glass-card p-5 animate-fade-in">
          <div className="text-xs font-bold text-gray-300 uppercase tracking-widest mb-4 flex items-center gap-2">
            <svg className="w-3.5 h-3.5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" /></svg>
            Customize Household &amp; Lifestyle
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs text-gray-300 font-medium">Commute mode</span>
              <select
                value={selected.commuteMode || (selected.type === "senior" ? "none" : "car")}
                onChange={(e) => handleFieldChange("commuteMode", e.target.value)}
                className="text-sm bg-slate-900/90 border border-white/15 text-white rounded-xl px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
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
                <span className="text-xs text-gray-300 font-medium">One-way distance (km)</span>
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={selected.commuteDistanceKm ?? 10}
                  onChange={(e) => handleFieldChange("commuteDistanceKm", Math.max(1, Number(e.target.value) || 1))}
                  className="text-sm bg-white/5 border border-white/15 text-white rounded-xl px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none focus:bg-white/10 transition-colors"
                  aria-label="Commute distance in kilometers"
                />
              </label>
            )}

            <label className="flex flex-col gap-1.5">
              <span className="text-xs text-gray-300 font-medium">Home size (sq ft)</span>
              <input
                type="number"
                min="100"
                max="5000"
                value={selected.homeSizeSqft ?? 500}
                onChange={(e) => handleFieldChange("homeSizeSqft", Math.max(100, Number(e.target.value) || 100))}
                className="text-sm bg-white/5 border border-white/15 text-white rounded-xl px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none focus:bg-white/10 transition-colors"
                aria-label="Home size in square feet"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs text-gray-300 font-medium">No. of rooms</span>
              <input
                type="number"
                min="1"
                max="20"
                value={selected.roomCount ?? 3}
                onChange={(e) => handleFieldChange("roomCount", Math.max(1, Number(e.target.value) || 1))}
                className="text-sm bg-white/5 border border-white/15 text-white rounded-xl px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none focus:bg-white/10 transition-colors"
                aria-label="Number of rooms"
              />
            </label>

            <div className="flex flex-col gap-2 col-span-2 md:col-span-2">
              <span className="text-xs text-gray-300 font-medium">Household sensitivities &amp; equipment</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  { key: "hasYoungChildren", label: "Young children", icon: "👶" },
                  { key: "hasSeniorMember", label: "Senior member (60+)", icon: "🧓" },
                  { key: "hasAsthmaticMember", label: "Asthmatic member", icon: "😮‍💨" },
                  { key: "hasAirPurifier", label: "Has air purifier", icon: "💨" },
                ].map(({ key, label, icon }) => {
                  const checked = Boolean(selected[key as keyof PersonaConfig]);
                  return (
                    <label key={key} className="flex items-center gap-2.5 text-sm text-gray-200 cursor-pointer group select-none">
                      <div
                        className={`relative w-4 h-4 rounded border-2 flex items-center justify-center transition-all group-focus-within:ring-2 group-focus-within:ring-blue-400 ${
                          checked ? "bg-blue-500 border-blue-500" : "border-white/30 group-hover:border-white/50"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) => handleFieldChange(key as keyof PersonaConfig, e.target.checked)}
                          className="sr-only"
                        />
                        {checked && (
                          <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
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
    </section>
  );
}
