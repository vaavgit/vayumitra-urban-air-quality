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
  defaults: Omit<PersonaConfig, "type">;
}> = [
  {
    type: "commuter",
    icon: "🚗",
    label: "Daily Commuter",
    desc: "Office-goer with regular car or two-wheeler commute",
    defaults: { commuteMode: "car", commuteDistanceKm: 15, homeSizeSqft: 500, roomCount: 2 },
  },
  {
    type: "family",
    icon: "👨‍👩‍👧",
    label: "Family with Children",
    desc: "Household with young kids needing school-safe routines",
    defaults: { hasYoungChildren: true, commuteMode: "car", commuteDistanceKm: 10, homeSizeSqft: 800, roomCount: 3 },
  },
  {
    type: "senior",
    icon: "🧓",
    label: "Senior / Asthmatic",
    desc: "Elderly or health-sensitive member needing strict protection",
    defaults: { commuteMode: "none", hasSeniorMember: true, hasAsthmaticMember: true, homeSizeSqft: 400, roomCount: 2 },
  },
  {
    type: "community",
    icon: "🏘️",
    label: "RWA / Community",
    desc: "Society coordinator planning neighborhood clean-air actions",
    defaults: { homeSizeSqft: 1200, roomCount: 5 },
  },
];

// 1-Click Evaluator Presets recommended for judges
const EVALUATOR_PRESETS: Array<{ label: string; city: string; persona: PersonaConfig }> = [
  {
    label: "Delhi Commuter (Car)",
    city: "Delhi",
    persona: { type: "commuter", commuteMode: "car", commuteDistanceKm: 15, homeSizeSqft: 500, roomCount: 2 },
  },
  {
    label: "Mumbai Family",
    city: "Mumbai",
    persona: { type: "family", hasYoungChildren: true, commuteMode: "two_wheeler", commuteDistanceKm: 8, homeSizeSqft: 650, roomCount: 3 },
  },
  {
    label: "Patna Senior (Asthma)",
    city: "Patna",
    persona: { type: "senior", commuteMode: "none", hasSeniorMember: true, hasAsthmaticMember: true, homeSizeSqft: 400, roomCount: 2 },
  },
  {
    label: "Bengaluru RWA",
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
    <section aria-label="Persona Selector" className="space-y-4">
      {/* 1-Click Evaluator Presets */}
      <div className="bg-amber-50 border border-amber-400 rounded-xl p-3">
        <div className="text-xs font-bold text-amber-950 mb-2">
          🎯 1-Click Evaluator Presets (loads city telemetry + tailored action plan):
        </div>
        <div className="flex flex-wrap gap-2">
          {EVALUATOR_PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => onPresetLoad(p.city, p.persona)}
              className="text-xs bg-amber-100 hover:bg-amber-200 text-amber-950 border border-amber-400 rounded-full px-3 py-1.5 transition-colors font-semibold"
              aria-label={`Load preset: ${p.label}`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Persona Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {PERSONAS.map((p) => (
          <button
            key={p.type}
            type="button"
            onClick={() => handlePersonaClick(p)}
            className={`w-full text-left rounded-xl border-2 p-3 transition-all ${
              selected?.type === p.type
                ? "border-blue-600 bg-blue-50 shadow-md"
                : "border-gray-200 bg-white hover:border-blue-400 hover:shadow-sm"
            }`}
            aria-pressed={selected?.type === p.type}
            aria-label={`Select persona: ${p.label}`}
          >
            <div className="text-2xl mb-1" aria-hidden="true">{p.icon}</div>
            <div className="font-semibold text-sm text-gray-900">{p.label}</div>
            <div className="text-xs text-gray-600 mt-1 leading-tight">{p.desc}</div>
          </button>
        ))}
      </div>

      {/* Customize Profile Form */}
      {selected && (
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 grid grid-cols-2 md:grid-cols-3 gap-3">
          <div className="col-span-2 md:col-span-3 text-xs font-bold text-gray-700 uppercase tracking-wide mb-1">
            Customize Household & Lifestyle Profile
          </div>

          <label className="flex flex-col gap-1">
            <span className="text-xs text-gray-700 font-medium">Commute mode</span>
            <select
              value={selected.commuteMode || (selected.type === "senior" ? "none" : "car")}
              onChange={(e) => handleFieldChange("commuteMode", e.target.value)}
              className="text-sm bg-white border border-gray-300 rounded-lg px-2 py-1.5 focus:ring-2 focus:ring-blue-500 focus:outline-none"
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
            <label className="flex flex-col gap-1">
              <span className="text-xs text-gray-700 font-medium">One-way distance (km)</span>
              <input
                type="number"
                min="1"
                max="100"
                value={selected.commuteDistanceKm ?? 10}
                onChange={(e) => handleFieldChange("commuteDistanceKm", Math.max(1, Number(e.target.value)))}
                className="text-sm bg-white border border-gray-300 rounded-lg px-2 py-1.5 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                aria-label="Commute distance in kilometers"
              />
            </label>
          )}

          <label className="flex flex-col gap-1">
            <span className="text-xs text-gray-700 font-medium">Home size (sq ft)</span>
            <input
              type="number"
              min="100"
              max="5000"
              value={selected.homeSizeSqft ?? 500}
              onChange={(e) => handleFieldChange("homeSizeSqft", Math.max(100, Number(e.target.value)))}
              className="text-sm bg-white border border-gray-300 rounded-lg px-2 py-1.5 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              aria-label="Home size in square feet"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-xs text-gray-700 font-medium">No. of rooms</span>
            <input
              type="number"
              min="1"
              max="20"
              value={selected.roomCount ?? 3}
              onChange={(e) => handleFieldChange("roomCount", Math.max(1, Number(e.target.value)))}
              className="text-sm bg-white border border-gray-300 rounded-lg px-2 py-1.5 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              aria-label="Number of rooms"
            />
          </label>

          <div className="flex flex-col gap-2 col-span-2 md:col-span-2">
            <span className="text-xs text-gray-700 font-medium">Household sensitivities & equipment</span>
            <div className="grid grid-cols-2 gap-2">
              <label className="flex items-center gap-2 text-sm text-gray-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selected.hasYoungChildren || false}
                  onChange={(e) => handleFieldChange("hasYoungChildren", e.target.checked)}
                  className="w-4 h-4 rounded"
                />
                Young children
              </label>
              <label className="flex items-center gap-2 text-sm text-gray-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selected.hasSeniorMember || false}
                  onChange={(e) => handleFieldChange("hasSeniorMember", e.target.checked)}
                  className="w-4 h-4 rounded"
                />
                Senior member (60+)
              </label>
              <label className="flex items-center gap-2 text-sm text-gray-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selected.hasAsthmaticMember || false}
                  onChange={(e) => handleFieldChange("hasAsthmaticMember", e.target.checked)}
                  className="w-4 h-4 rounded"
                />
                Asthmatic member
              </label>
              <label className="flex items-center gap-2 text-sm text-gray-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selected.hasAirPurifier || false}
                  onChange={(e) => handleFieldChange("hasAirPurifier", e.target.checked)}
                  className="w-4 h-4 rounded"
                />
                Has air purifier
              </label>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
