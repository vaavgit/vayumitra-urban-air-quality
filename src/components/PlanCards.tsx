"use client";

import { useState } from "react";
import type { RoutineCard, IAQHack, CommuteAlternative } from "@/lib/types";
import { getCostTierColor, getImpactColor } from "@/lib/ui-helpers";

interface PlanCardsProps {
  summary: string;
  morning: RoutineCard;
  afternoon: RoutineCard;
  evening: RoutineCard;
  iaqHacks: IAQHack[];
  commuteAlt: CommuteAlternative;
  confidence: "ai" | "deterministic";
  lang?: "en" | "hi";
  onReadAloud: (text: string) => void;
  onStopSpeech: () => void;
}

const ROUTINE_CONFIG = {
  morning:   { en: "🌅 Morning",   hi: "🌅 सुबह (Morning)",   gradient: "from-amber-500/20 to-orange-500/10",  border: "border-amber-500/35",  accent: "text-amber-300", glow: "rgba(245,158,11,0.15)" },
  afternoon: { en: "☀️ Afternoon", hi: "☀️ दोपहर (Afternoon)", gradient: "from-orange-500/20 to-red-500/10",    border: "border-orange-500/35", accent: "text-orange-300", glow: "rgba(249,115,22,0.15)" },
  evening:   { en: "🌆 Evening",   hi: "🌆 शाम (Evening)",     gradient: "from-indigo-500/20 to-violet-500/10", border: "border-indigo-500/35", accent: "text-indigo-300", glow: "rgba(99,102,241,0.15)" },
};

export default function PlanCards({
  summary,
  morning,
  afternoon,
  evening,
  iaqHacks,
  commuteAlt,
  confidence,
  lang = "en",
  onReadAloud,
  onStopSpeech,
}: PlanCardsProps) {
  const [activeTab, setActiveTab] = useState<"morning" | "afternoon" | "evening">("morning");
  const [viewAll, setViewAll] = useState(false);
  const [expandedHack, setExpandedHack] = useState<number | null>(0);

  const routines = { morning, afternoon, evening };
  const activeCard = routines[activeTab];
  const activeCfg = ROUTINE_CONFIG[activeTab];

  const fullPlanNarration = `${summary}. Morning ${morning.timeRange}: ${morning.recommended.join(". ")}. Afternoon ${afternoon.timeRange}: ${afternoon.recommended.join(". ")}. Evening ${evening.timeRange}: ${evening.recommended.join(". ")}. Sustainable choice: ${commuteAlt.justification}`;

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Top bar: confidence badge + TTS controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {confidence === "ai" ? (
          <span className="inline-flex items-center gap-1.5 bg-purple-500/15 text-purple-200 border border-purple-500/35 rounded-full px-3.5 py-1.5 text-xs font-semibold">
            <svg className="w-3.5 h-3.5 text-purple-300" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
            Personalized by Gemini 3.8 Flash + Verified Physics Engine
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 bg-blue-500/15 text-blue-200 border border-blue-500/35 rounded-full px-3.5 py-1.5 text-xs font-semibold">
            🔢 Physics-Engine Plan (Deterministic fallback active)
          </span>
        )}

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => onReadAloud(fullPlanNarration)}
            className="flex items-center gap-1.5 text-xs bg-white/5 hover:bg-white/10 text-gray-200 border border-white/15 rounded-full px-3 py-1.5 font-medium transition-colors"
            aria-label="Read full action plan aloud"
          >
            🔊 Read Full Plan
          </button>
          <button
            type="button"
            onClick={onStopSpeech}
            className="flex items-center gap-1.5 text-xs bg-white/5 hover:bg-white/10 text-gray-300 border border-white/15 rounded-full px-3 py-1.5 font-medium transition-colors"
            aria-label="Stop speech playback"
          >
            ⏹ Stop
          </button>
        </div>
      </div>

      {/* Summary banner */}
      {summary && (
        <div className="glass-card px-5 py-4 border-l-4 border-l-blue-500">
          <div className="text-xs font-bold text-blue-300 uppercase tracking-widest mb-1">
            📋 {lang === "hi" ? "आज का आकलन और मुख्य कार्रवाई" : "Today's Assessment & Priority Action"}
          </div>
          <p className="text-sm text-gray-100 leading-relaxed">{summary}</p>
        </div>
      )}

      {/* Routine Switcher + All View Toggle */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div
            role="tablist"
            aria-label="Daily routine time of day"
            className="flex gap-1 p-1 rounded-2xl bg-white/5 border border-white/10"
          >
            {(["morning", "afternoon", "evening"] as const).map((tab) => {
              const cfg = ROUTINE_CONFIG[tab];
              const label = lang === "hi" ? cfg.hi : cfg.en;
              const isSelected = !viewAll && activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setViewAll(false);
                    setActiveTab(tab);
                  }}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                    isSelected
                      ? "bg-white/15 text-white shadow-sm border border-white/20"
                      : "text-gray-400 hover:text-gray-200"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setViewAll((v) => !v)}
            className={`text-xs px-3 py-1.5 rounded-xl border font-medium transition-all ${
              viewAll
                ? "bg-blue-500/20 border-blue-400/50 text-blue-200"
                : "bg-white/5 border-white/10 text-gray-300 hover:bg-white/10"
            }`}
            aria-pressed={viewAll}
          >
            {viewAll ? "⊞ Tabbed View" : "▤ Show All 3 Times"}
          </button>
        </div>

        {viewAll ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {(["morning", "afternoon", "evening"] as const).map((tab) => (
              <RoutineDetailCard
                key={tab}
                card={routines[tab]}
                cfg={ROUTINE_CONFIG[tab]}
                lang={lang}
                onReadAloud={onReadAloud}
                compact
              />
            ))}
          </div>
        ) : (
          <div role="tabpanel" aria-label={`${activeTab} routine`}>
            <RoutineDetailCard card={activeCard} cfg={activeCfg} lang={lang} onReadAloud={onReadAloud} />
          </div>
        )}
      </div>

      {/* Sustainable Alternative */}
      <section aria-label="Sustainable Alternative and Quantified Impact" className="glass-card p-5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.06] to-teal-500/[0.04] pointer-events-none" />
        <h3 className="font-bold text-white text-base mb-4 flex items-center gap-2 relative">
          <span className="text-xl" aria-hidden="true">🚆</span>
          {lang === "hi" ? "टिकाऊ विकल्प और प्रत्यक्ष प्रभाव" : "Sustainable Alternative & Direct Impact"}
        </h3>

        {/* Before -> After */}
        <div className="flex flex-wrap items-center gap-3 mb-4 p-3.5 rounded-xl bg-white/5 border border-white/10 relative">
          <span className="text-sm text-rose-300 line-through">{commuteAlt.current}</span>
          <svg className="w-5 h-5 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
          <span className="text-sm text-emerald-300 font-bold">{commuteAlt.recommended}</span>
        </div>

        <p className="text-sm text-gray-200 leading-relaxed mb-4 relative">{commuteAlt.justification}</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 relative">
          <ImpactMetric icon="🌱" value={`${commuteAlt.co2eSavedKgPerDay} kg`} label="CO₂e avoided / day" color="green" />
          <ImpactMetric icon="😷" value={`${commuteAlt.pm25ReductionPercent}%`} label="less PM2.5 exposure" color="blue" />
          <ImpactMetric icon="🌳" value={`${commuteAlt.treeEquivalent} trees`} label="annual equivalent" color="emerald" />
        </div>
      </section>

      {/* IAQ Hacks */}
      <section aria-label="Indoor Air Quality Hacks">
        <h3 className="font-bold text-white text-base mb-4 flex flex-wrap items-center gap-2">
          <span className="text-xl" aria-hidden="true">🏠</span>
          {lang === "hi" ? "घर के अंदर की वायु सुधार के उपाय (IAQ Hacks)" : "Indoor Air Quality (IAQ) Hacks"}
          <span className="text-xs font-normal text-gray-400 ml-1">· Prioritized: Free → DIY → Appliance</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {iaqHacks.map((hack, idx) => {
            const isExpanded = expandedHack === idx;
            return (
              <button
                key={`${hack.priority}-${idx}`}
                type="button"
                onClick={() => setExpandedHack(isExpanded ? null : idx)}
                className={`text-left glass-card p-4 transition-all group border ${
                  isExpanded
                    ? "bg-white/[0.09] border-blue-400/40 shadow-lg"
                    : "hover:bg-white/[0.08] border-white/10"
                }`}
                aria-expanded={isExpanded}
              >
                <div className="flex items-start justify-between mb-2 gap-2">
                  <span className="font-semibold text-white text-sm leading-tight group-hover:text-blue-300 transition-colors">
                    {hack.title}
                  </span>
                  <div className="flex flex-col gap-1 items-end shrink-0">
                    <span className={`text-[10px] border rounded-full px-2 py-0.5 font-semibold ${getCostTierColor(hack.costTier)}`}>
                      {hack.costTier}
                    </span>
                    <span className={`text-[10px] ${getImpactColor(hack.impact)}`}>{hack.impact} Impact</span>
                  </div>
                </div>
                <p className={`text-xs leading-relaxed ${isExpanded ? "text-gray-200 pt-2 border-t border-white/10" : "text-gray-400 line-clamp-2"}`}>
                  {hack.description}
                </p>
                <div className="flex items-center gap-1 mt-2.5 text-blue-300 text-[11px] font-medium">
                  <svg className={`w-3 h-3 transition-transform ${isExpanded ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                  {isExpanded ? "Show less" : "Read full tip"}
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function RoutineDetailCard({
  card,
  cfg,
  lang,
  onReadAloud,
  compact = false,
}: {
  card: RoutineCard;
  cfg: (typeof ROUTINE_CONFIG)["morning"];
  lang: "en" | "hi";
  onReadAloud: (t: string) => void;
  compact?: boolean;
}) {
  const title = lang === "hi" ? cfg.hi : cfg.en;
  return (
    <article
      className={`rounded-2xl border-2 ${cfg.border} p-5 bg-gradient-to-br ${cfg.gradient} transition-all`}
      style={{ boxShadow: `0 0 32px ${cfg.glow}` }}
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h4 className="font-bold text-lg text-white">{title}</h4>
          <div className={`text-sm ${cfg.accent} font-medium`}>{card.timeRange}</div>
        </div>
        <button
          type="button"
          onClick={() => onReadAloud(`${title}: ${card.timeRange}. Recommended: ${card.recommended.join(". ")}. Avoid: ${card.avoid.join(". ")}.`)}
          className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
          aria-label={`Read ${title} routine aloud`}
          title="Read aloud"
        >
          🔊
        </button>
      </div>

      <div className={`grid ${compact ? "grid-cols-1" : "md:grid-cols-2"} gap-4 mb-4`}>
        <div className="space-y-2">
          <div className="text-xs font-bold text-emerald-300 flex items-center gap-1.5 uppercase tracking-wide">
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
            Do This
          </div>
          <ul className="space-y-1.5">
            {card.recommended.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-100">
                <span className="text-emerald-400 mt-0.5 shrink-0">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2">
          <div className="text-xs font-bold text-rose-300 flex items-center gap-1.5 uppercase tracking-wide">
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"/></svg>
            Avoid
          </div>
          <ul className="space-y-1.5">
            {card.avoid.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-100">
                <span className="text-rose-400 mt-0.5 shrink-0">✕</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 pt-3 space-y-1">
        <div className="text-xs text-blue-200 italic">{card.timing}</div>
        <div className="text-xs text-emerald-300 font-medium">{card.co2eImpact}</div>
        <div className="text-xs text-purple-200 font-medium">{card.pm25Impact}</div>
      </div>
    </article>
  );
}

function ImpactMetric({ icon, value, label, color }: { icon: string; value: string; label: string; color: string }) {
  const colorMap: Record<string, string> = {
    green:   "bg-green-500/10 border-green-500/25 text-green-300",
    blue:    "bg-blue-500/10 border-blue-500/25 text-blue-300",
    emerald: "bg-emerald-500/10 border-emerald-500/25 text-emerald-300",
  };
  return (
    <div className={`flex flex-col items-center border rounded-2xl p-3.5 text-center ${colorMap[color]}`}>
      <span className="text-2xl mb-1" aria-hidden="true">{icon}</span>
      <span className="font-bold text-white text-base">{value}</span>
      <span className="text-xs mt-0.5 text-gray-300">{label}</span>
    </div>
  );
}
