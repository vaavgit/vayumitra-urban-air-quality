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
  morning: {
    en: "🌅 Morning",
    hi: "🌅 सुबह (Morning)",
    cardClass: "border-amber-200 bg-gradient-to-br from-amber-50/85 via-white to-white",
    accent: "text-amber-800",
  },
  afternoon: {
    en: "☀️ Afternoon",
    hi: "☀️ दोपहर (Afternoon)",
    cardClass: "border-orange-200 bg-gradient-to-br from-orange-50/80 via-white to-white",
    accent: "text-orange-800",
  },
  evening: {
    en: "🌆 Evening",
    hi: "🌆 शाम (Evening)",
    cardClass: "border-indigo-200 bg-gradient-to-br from-indigo-50/75 via-white to-white",
    accent: "text-indigo-800",
  },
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
          <span className="inline-flex items-center gap-1.5 bg-violet-50 text-violet-900 border border-violet-200 rounded-full px-3.5 py-1.5 text-xs font-semibold">
            <svg className="w-3.5 h-3.5 text-violet-700" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
            Personalized by Gemini 3.8 Flash + Verified Physics Engine
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 bg-sky-50 text-sky-900 border border-sky-200 rounded-full px-3.5 py-1.5 text-xs font-semibold">
            🔢 Physics-Engine Plan (Deterministic fallback active)
          </span>
        )}

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => onReadAloud(fullPlanNarration)}
            className="flex items-center gap-1.5 text-xs bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 rounded-full px-3.5 py-1.5 font-medium transition-colors shadow-2xs"
            aria-label="Read full action plan aloud"
          >
            🔊 Read Full Plan
          </button>
          <button
            type="button"
            onClick={onStopSpeech}
            className="flex items-center gap-1.5 text-xs bg-white hover:bg-slate-50 text-slate-600 border border-slate-200 rounded-full px-3.5 py-1.5 font-medium transition-colors shadow-2xs"
            aria-label="Stop speech playback"
          >
            ⏹ Stop
          </button>
        </div>
      </div>

      {/* Summary banner */}
      {summary && (
        <div className="glass-card px-5 py-4 border-l-4 border-l-slate-900">
          <div className="text-xs font-bold text-slate-600 uppercase tracking-widest mb-1">
            📋 {lang === "hi" ? "आज का आकलन और मुख्य कार्रवाई" : "Today's Assessment & Priority Action"}
          </div>
          <p className="text-sm text-slate-800 leading-relaxed font-medium">{summary}</p>
        </div>
      )}

      {/* Routine Switcher + All View Toggle */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div
            role="tablist"
            aria-label="Daily routine time of day"
            className="flex gap-1 p-1 rounded-2xl bg-white/80 backdrop-blur border border-slate-200 shadow-2xs"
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
                      ? "bg-slate-900 text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/70"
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
            className={`text-xs px-3.5 py-2 rounded-xl border font-semibold transition-all shadow-2xs ${
              viewAll
                ? "bg-slate-900 border-slate-900 text-white"
                : "bg-white/90 border-slate-200 text-slate-700 hover:bg-white"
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
      <section aria-label="Sustainable Alternative and Quantified Impact" className="glass-card p-5 border border-emerald-200/80 bg-gradient-to-br from-emerald-50/75 via-white/85 to-white">
        <h3 className="font-bold text-slate-900 text-base mb-4 flex items-center gap-2">
          <span className="text-xl" aria-hidden="true">🚆</span>
          {lang === "hi" ? "टिकाऊ विकल्प और प्रत्यक्ष प्रभाव" : "Sustainable Alternative & Direct Impact"}
        </h3>

        <div className="flex flex-wrap items-center gap-3 mb-4 p-3.5 rounded-xl bg-white border border-slate-200/80">
          <span className="text-sm text-rose-700 line-through font-medium">{commuteAlt.current}</span>
          <svg className="w-5 h-5 text-emerald-700 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
          <span className="text-sm text-emerald-800 font-bold">{commuteAlt.recommended}</span>
        </div>

        <p className="text-sm text-slate-700 leading-relaxed mb-4">{commuteAlt.justification}</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <ImpactMetric icon="🌱" value={`${commuteAlt.co2eSavedKgPerDay} kg`} label="CO₂e avoided / day" color="green" />
          <ImpactMetric icon="😷" value={`${commuteAlt.pm25ReductionPercent}%`} label="less PM2.5 exposure" color="blue" />
          <ImpactMetric icon="🌳" value={`${commuteAlt.treeEquivalent} trees`} label="annual equivalent" color="emerald" />
        </div>
      </section>

      {/* IAQ Hacks */}
      <section aria-label="Indoor Air Quality Hacks">
        <h3 className="font-bold text-slate-900 text-base mb-4 flex flex-wrap items-center gap-2">
          <span className="text-xl" aria-hidden="true">🏠</span>
          {lang === "hi" ? "घर के अंदर की वायु सुधार के उपाय (IAQ Hacks)" : "Indoor Air Quality (IAQ) Hacks"}
          <span className="text-xs font-normal text-slate-500 ml-1">· Prioritized: Free → DIY → Appliance</span>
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
                    ? "bg-white border-slate-900/25 shadow-md"
                    : "bg-white/80 hover:bg-white border-slate-200/90"
                }`}
                aria-expanded={isExpanded}
              >
                <div className="flex items-start justify-between mb-2 gap-2">
                  <span className="font-semibold text-slate-900 text-sm leading-tight group-hover:text-teal-800 transition-colors">
                    {hack.title}
                  </span>
                  <div className="flex flex-col gap-1 items-end shrink-0">
                    <span className={`text-[10px] border rounded-full px-2 py-0.5 font-semibold ${getCostTierColor(hack.costTier)}`}>
                      {hack.costTier}
                    </span>
                    <span className={`text-[10px] ${getImpactColor(hack.impact)}`}>{hack.impact} Impact</span>
                  </div>
                </div>
                <p className={`text-xs leading-relaxed ${isExpanded ? "text-slate-700 pt-2 border-t border-slate-100" : "text-slate-600 line-clamp-2"}`}>
                  {hack.description}
                </p>
                <div className="flex items-center gap-1 mt-2.5 text-teal-700 text-[11px] font-semibold">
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
    <article className={`rounded-2xl border p-5 shadow-sm backdrop-blur-md transition-all ${cfg.cardClass}`}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h4 className="font-bold text-lg text-slate-900">{title}</h4>
          <div className={`text-sm ${cfg.accent} font-semibold`}>{card.timeRange}</div>
        </div>
        <button
          type="button"
          onClick={() => onReadAloud(`${title}: ${card.timeRange}. Recommended: ${card.recommended.join(". ")}. Avoid: ${card.avoid.join(". ")}.`)}
          className="p-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 transition-colors shadow-2xs"
          aria-label={`Read ${title} routine aloud`}
          title="Read aloud"
        >
          🔊
        </button>
      </div>

      <div className={`grid ${compact ? "grid-cols-1" : "md:grid-cols-2"} gap-4 mb-4`}>
        <div className="space-y-2">
          <div className="text-xs font-bold text-emerald-800 flex items-center gap-1.5 uppercase tracking-wide">
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
            Do This
          </div>
          <ul className="space-y-1.5">
            {card.recommended.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-800">
                <span className="text-emerald-600 mt-0.5 shrink-0 font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2">
          <div className="text-xs font-bold text-rose-700 flex items-center gap-1.5 uppercase tracking-wide">
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"/></svg>
            Avoid
          </div>
          <ul className="space-y-1.5">
            {card.avoid.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-800">
                <span className="text-rose-600 mt-0.5 shrink-0 font-bold">✕</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-200/80 pt-3 space-y-1">
        <div className="text-xs text-slate-600 italic">{card.timing}</div>
        <div className="text-xs text-emerald-800 font-semibold">{card.co2eImpact}</div>
        <div className="text-xs text-violet-800 font-semibold">{card.pm25Impact}</div>
      </div>
    </article>
  );
}

function ImpactMetric({ icon, value, label, color }: { icon: string; value: string; label: string; color: string }) {
  const colorMap: Record<string, string> = {
    green:   "bg-white/95 border-emerald-200 text-emerald-900",
    blue:    "bg-white/95 border-sky-200 text-sky-900",
    emerald: "bg-white/95 border-teal-200 text-teal-900",
  };
  return (
    <div className={`flex flex-col items-center border rounded-2xl p-3.5 text-center shadow-2xs ${colorMap[color]}`}>
      <span className="text-2xl mb-1" aria-hidden="true">{icon}</span>
      <span className="font-bold text-slate-900 text-base">{value}</span>
      <span className="text-xs mt-0.5 text-slate-600 font-medium">{label}</span>
    </div>
  );
}
