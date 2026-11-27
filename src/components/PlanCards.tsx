"use client";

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
  const fullPlanNarration = `${summary}. Morning ${morning.timeRange}: ${morning.recommended.join(". ")}. Afternoon ${afternoon.timeRange}: ${afternoon.recommended.join(". ")}. Evening ${evening.timeRange}: ${evening.recommended.join(". ")}. Sustainable choice: ${commuteAlt.justification}`;

  return (
    <div className="space-y-6">
      {/* Confidence badge + Accessibility Speech Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        {confidence === "ai" ? (
          <span className="inline-flex items-center gap-1 bg-purple-100 text-purple-900 border border-purple-400 rounded-full px-3 py-1 font-medium">
            ✨ Personalized by Gemini 3.8 Flash + Verified Physics Engine
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-900 border border-blue-400 rounded-full px-3 py-1 font-medium">
            🔢 Physics-Engine Plan (Deterministic fallback active)
          </span>
        )}

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => onReadAloud(fullPlanNarration)}
            className="text-xs bg-white hover:bg-gray-100 text-gray-800 border border-gray-300 rounded-full px-3 py-1.5 font-medium transition-colors"
            aria-label="Read full action plan aloud"
          >
            🔊 Read Full Plan
          </button>
          <button
            type="button"
            onClick={onStopSpeech}
            className="text-xs bg-white hover:bg-gray-100 text-gray-700 border border-gray-300 rounded-full px-3 py-1.5 font-medium transition-colors"
            aria-label="Stop speech playback"
          >
            ⏹ Stop
          </button>
        </div>
      </div>

      {/* Executive Summary Banner */}
      {summary && (
        <div className="bg-blue-50 border border-blue-300 rounded-xl p-4 text-sm text-blue-950 leading-relaxed">
          <strong className="block mb-1">📋 Today&apos;s Assessment &amp; Priority Action:</strong>
          {summary}
        </div>
      )}

      {/* Low-Emission Daily Routines */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <RoutineCardUI card={morning} label={lang === "hi" ? "🌅 सुबह (Morning)" : "🌅 Morning"} color="yellow" onReadAloud={onReadAloud} />
        <RoutineCardUI card={afternoon} label={lang === "hi" ? "☀️ दोपहर (Afternoon)" : "☀️ Afternoon"} color="orange" onReadAloud={onReadAloud} />
        <RoutineCardUI card={evening} label={lang === "hi" ? "🌆 शाम (Evening)" : "🌆 Evening"} color="indigo" onReadAloud={onReadAloud} />
      </div>

      {/* Sustainable Alternative & Quantified Impact */}
      <section aria-label="Sustainable Alternative and Quantified Impact" className="bg-green-50 border-2 border-green-400 rounded-2xl p-5">
        <h3 className="font-bold text-green-950 text-lg mb-3 flex items-center gap-2">
          {lang === "hi" ? "🚆 टिकाऊ विकल्प और प्रत्यक्ष प्रभाव" : "🚆 Sustainable Alternative & Direct Impact"}
        </h3>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="text-sm text-gray-800 mb-2">
              <span className="line-through text-red-700">{commuteAlt.current}</span>
              <span className="mx-2" aria-hidden="true">→</span>
              <span className="font-bold text-green-900">{commuteAlt.recommended}</span>
            </div>
            <p className="text-sm text-gray-800 leading-relaxed">{commuteAlt.justification}</p>
          </div>
          <div className="flex flex-row sm:flex-col gap-3 sm:min-w-[160px]">
            <ImpactBadge icon="🌱" value={`${commuteAlt.co2eSavedKgPerDay} kg CO₂e`} label="avoided/day" color="green" />
            <ImpactBadge icon="😷" value={`${commuteAlt.pm25ReductionPercent}%`} label="less PM2.5 exposure" color="blue" />
            <ImpactBadge icon="🌳" value={`${commuteAlt.treeEquivalent} trees`} label="annual equivalent" color="emerald" />
          </div>
        </div>
      </section>

      {/* IAQ Hacks */}
      <section aria-label="Indoor Air Quality Hacks">
        <h3 className="font-bold text-gray-900 text-lg mb-3 flex flex-wrap items-center gap-2">
          {lang === "hi" ? "🏠 घर के अंदर की वायु सुधार के उपाय (IAQ Hacks)" : "🏠 Indoor Air Quality (IAQ) Hacks"}
          <span className="text-sm font-normal text-gray-700">(prioritized by cost: Free → DIY → Appliance)</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {iaqHacks.map((hack, idx) => (
            <div
              key={`${hack.priority}-${idx}`}
              className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-2">
                <span className="font-semibold text-gray-900 text-sm leading-tight pr-2">{hack.title}</span>
                <div className="flex flex-col gap-1 items-end shrink-0">
                  <span className={`text-xs border rounded-full px-2 py-0.5 font-medium ${getCostTierColor(hack.costTier)}`}>
                    {hack.costTier}
                  </span>
                  <span className={`text-xs ${getImpactColor(hack.impact)}`}>{hack.impact} Impact</span>
                </div>
              </div>
              <p className="text-xs text-gray-700 leading-relaxed">{hack.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function RoutineCardUI({
  card,
  label,
  color,
  onReadAloud,
}: {
  card: RoutineCard;
  label: string;
  color: string;
  onReadAloud: (t: string) => void;
}) {
  const colorMap: Record<string, string> = {
    yellow: "border-yellow-400 bg-yellow-50",
    orange: "border-orange-400 bg-orange-50",
    indigo: "border-indigo-300 bg-indigo-50",
  };

  const readText = `${label} routine: ${card.timeRange}. Recommended: ${card.recommended.join(". ")}. Avoid: ${card.avoid.join(". ")}. ${card.timing}`;

  return (
    <article className={`rounded-xl border-2 ${colorMap[color]} p-4`}>
      <div className="flex items-center justify-between mb-2">
        <h4 className="font-bold text-gray-900">{label}</h4>
        <button
          type="button"
          onClick={() => onReadAloud(readText)}
          className="text-xs text-gray-700 hover:text-gray-950 p-1 rounded-full hover:bg-white/80 transition-colors"
          aria-label={`Read ${label} routine aloud`}
          title="Read aloud"
        >
          🔊
        </button>
      </div>
      <div className="text-xs text-gray-700 mb-3 font-medium">{card.timeRange}</div>

      <div className="mb-3">
        <div className="text-xs font-bold text-green-900 mb-1">✅ Recommended:</div>
        <ul className="list-disc pl-4 space-y-1">
          {card.recommended.map((item, i) => (
            <li key={i} className="text-xs text-gray-800">
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="mb-3">
        <div className="text-xs font-bold text-red-800 mb-1">🚫 Avoid:</div>
        <ul className="list-disc pl-4 space-y-1">
          {card.avoid.map((item, i) => (
            <li key={i} className="text-xs text-gray-800">
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-gray-300/60 pt-2 space-y-1">
        <div className="text-xs text-blue-900 italic">{card.timing}</div>
        <div className="text-xs text-green-900 font-medium">{card.co2eImpact}</div>
        <div className="text-xs text-purple-900 font-medium">{card.pm25Impact}</div>
      </div>
    </article>
  );
}

function ImpactBadge({
  icon,
  value,
  label,
  color,
}: {
  icon: string;
  value: string;
  label: string;
  color: string;
}) {
  const colorMap: Record<string, string> = {
    green: "bg-green-100 border-green-400 text-green-950",
    blue: "bg-blue-100 border-blue-400 text-blue-950",
    emerald: "bg-emerald-100 border-emerald-400 text-emerald-950",
  };
  return (
    <div className={`flex flex-col items-center border rounded-xl p-2 text-center min-w-[110px] ${colorMap[color]}`}>
      <span className="text-xl mb-0.5" aria-hidden="true">{icon}</span>
      <span className="font-bold text-sm">{value}</span>
      <span className="text-xs">{label}</span>
    </div>
  );
}
