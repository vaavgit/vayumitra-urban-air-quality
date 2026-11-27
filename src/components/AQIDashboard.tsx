"use client";

import { getAQIEmoji } from "@/lib/ui-helpers";
import type { CPCBIndex } from "@/lib/types";

interface AQIDashboardProps {
  cityDisplayName?: string;
  naqi: CPCBIndex;
  pm25: number;
  pm10: number;
  no2: number;
  temperature: number;
  humidity: number;
  windSpeed: number;
  fetchedAt: string;
  source: string;
  loading?: boolean;
  lang?: "en" | "hi";
}

const HI_CATEGORY: Record<string, string> = {
  Good: "अच्छा",
  Satisfactory: "संतोषजनक",
  Moderate: "मध्यम",
  Poor: "खराब",
  "Very Poor": "बहुत खराब",
  Severe: "गंभीर",
};

const NAQI_BANDS = [
  { label: "Good", range: "0–50", color: "#22c55e", width: "10%" },
  { label: "Satisfactory", range: "51–100", color: "#84cc16", width: "10%" },
  { label: "Moderate", range: "101–200", color: "#eab308", width: "20%" },
  { label: "Poor", range: "201–300", color: "#f97316", width: "20%" },
  { label: "Very Poor", range: "301–400", color: "#ef4444", width: "20%" },
  { label: "Severe", range: "401–500", color: "#a855f7", width: "20%" },
];

function getAQIRingColor(category: string): { stroke: string; glow: string; gradient: [string, string] } {
  const map: Record<string, { stroke: string; glow: string; gradient: [string, string] }> = {
    Good:        { stroke: "#22c55e", glow: "rgba(34,197,94,0.4)",   gradient: ["#22c55e", "#86efac"] },
    Satisfactory:{ stroke: "#84cc16", glow: "rgba(132,204,22,0.4)",  gradient: ["#84cc16", "#bef264"] },
    Moderate:    { stroke: "#eab308", glow: "rgba(234,179,8,0.4)",   gradient: ["#eab308", "#fde047"] },
    Poor:        { stroke: "#f97316", glow: "rgba(249,115,22,0.4)",  gradient: ["#f97316", "#fdba74"] },
    "Very Poor": { stroke: "#ef4444", glow: "rgba(239,68,68,0.4)",   gradient: ["#ef4444", "#fca5a5"] },
    Severe:      { stroke: "#a855f7", glow: "rgba(168,85,247,0.4)",  gradient: ["#a855f7", "#d8b4fe"] },
  };
  return map[category] ?? { stroke: "#6b7280", glow: "rgba(107,114,128,0.4)", gradient: ["#6b7280", "#d1d5db"] };
}

function AQIRingGauge({ aqi, category }: { aqi: number; category: string }) {
  const r = 54;
  const cx = 70;
  const cy = 70;
  const totalAngle = 240;
  const circumference = 2 * Math.PI * r;
  const arcLen = (totalAngle / 360) * circumference;
  const maxAQI = 500;
  const fraction = Math.min(Math.max(aqi, 0) / maxAQI, 1);
  const filled = fraction * arcLen;
  const { glow, gradient } = getAQIRingColor(category);
  const gradId = `aqiGrad-${category.replace(/\s/g, "")}`;

  return (
    <svg viewBox="0 0 140 140" className="w-36 h-36 drop-shadow-lg" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={gradient[0]} />
          <stop offset="100%" stopColor={gradient[1]} />
        </linearGradient>
        <filter id="aqiGlow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      {/* Track */}
      <circle
        cx={cx} cy={cy} r={r}
        fill="none"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="10"
        strokeLinecap="round"
        strokeDasharray={`${arcLen} ${circumference}`}
        strokeDashoffset={0}
        transform={`rotate(150 ${cx} ${cy})`}
      />
      {/* Fill */}
      {aqi > 0 && (
        <circle
          cx={cx} cy={cy} r={r}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={`${filled} ${circumference}`}
          strokeDashoffset={0}
          transform={`rotate(150 ${cx} ${cy})`}
          filter="url(#aqiGlow)"
          style={{
            filter: `drop-shadow(0 0 8px ${glow})`,
            transition: "stroke-dasharray 1.2s cubic-bezier(0.4,0,0.2,1)",
          }}
        />
      )}
      <text x={cx} y={cy - 4} textAnchor="middle" fill="white" fontSize="26" fontWeight="800" fontFamily="inherit">
        {aqi}
      </text>
      <text x={cx} y={cy + 14} textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="9.5" fontWeight="600" letterSpacing="1" fontFamily="inherit">
        NAQI
      </text>
      <text x={cx} y={cy + 27} textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="8" fontFamily="inherit">
        / 500
      </text>
    </svg>
  );
}

function PollutantBar({
  label,
  value,
  unit,
  limit,
  subLabel,
  colorClass,
}: {
  label: string;
  value: number;
  unit: string;
  limit: number;
  subLabel: string;
  colorClass: string;
}) {
  const pct = limit < 500 ? Math.min((value / (limit * 2)) * 100, 100) : Math.min((value / 45) * 100, 100);
  const over = value > limit;
  return (
    <div className={`rounded-xl p-3.5 transition-all border ${over ? "bg-red-500/[0.07] border-red-500/25 hover:bg-red-500/[0.11]" : "bg-white/5 border-white/10 hover:bg-white/[0.08]"}`}>
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs text-gray-400 font-semibold">{label}</span>
        {over ? (
          <span className="text-[10px] text-red-400 font-semibold animate-pulse">▲ Exceeds CPCB</span>
        ) : (
          <span className="text-[10px] text-gray-500">{subLabel}</span>
        )}
      </div>
      <div className="flex items-baseline gap-1.5 mb-2">
        <span className="text-xl font-bold text-white">{typeof value === "number" ? value.toFixed(1) : "–"}</span>
        <span className="text-[11px] text-gray-400">{unit}</span>
      </div>
      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full ${colorClass} transition-all duration-1000`}
          style={{ width: `${Math.max(4, pct)}%` }}
        />
      </div>
    </div>
  );
}

function WeatherChip({ icon, label, hint }: { icon: string; label: string; hint?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-full px-3 py-1.5 text-gray-200 text-xs font-medium hover:bg-white/10 transition-colors">
      <span aria-hidden="true" className="text-sm">{icon}</span>
      <span>{label}</span>
      {hint && <span className="text-gray-400 text-[11px]">· {hint}</span>}
    </span>
  );
}

export default function AQIDashboard({
  cityDisplayName,
  naqi,
  pm25,
  pm10,
  no2,
  temperature,
  humidity,
  windSpeed,
  fetchedAt,
  source,
  loading,
  lang = "en",
}: AQIDashboardProps) {
  const emoji = getAQIEmoji(naqi.category);
  const displayCategory = lang === "hi" ? `${naqi.category} (${HI_CATEGORY[naqi.category] || naqi.category})` : naqi.category;
  const { stroke } = getAQIRingColor(naqi.category);
  const markerLeftPct = Math.min(Math.max((naqi.aqi / 500) * 100, 1), 99);
  const dispersionHint = windSpeed >= 12 ? "Good dispersion" : windSpeed >= 6 ? "Moderate mixing" : "Low wind — traps smog";

  return (
    <section
      aria-label="Live AQI Dashboard"
      aria-live="polite"
      aria-atomic="true"
      className="glass-card p-6 animate-fade-in-up relative overflow-hidden"
    >
      {/* Decorative background glow */}
      <div
        className="orb w-72 h-72 -top-24 -right-24"
        style={{ background: stroke }}
      />

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-5 relative">
        {cityDisplayName && (
          <div className="flex items-center gap-2.5 flex-wrap">
            <div className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
            <h3 className="text-base font-bold text-white">
              {lang === "hi" ? `लाइव वायु गुणवत्ता: ${cityDisplayName}` : `Live Air Quality: ${cityDisplayName}`}
            </h3>
            <span className="text-[11px] text-green-300 font-semibold bg-green-500/15 border border-green-500/35 px-2 py-0.5 rounded-full">
              LIVE
            </span>
          </div>
        )}
        {loading && (
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <span className="animate-spin text-blue-400">◌</span>
            <span>Refreshing…</span>
          </div>
        )}
      </div>

      {/* Main AQI section */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-6 relative">
        {/* AQI Ring Gauge */}
        <div className="flex flex-col items-center gap-2 shrink-0">
          <AQIRingGauge aqi={naqi.aqi} category={naqi.category} />
          <div
            className="flex items-center gap-1.5 px-3.5 py-1 rounded-full text-sm font-bold border"
            style={{
              background: `${stroke}22`,
              borderColor: `${stroke}55`,
              color: stroke,
            }}
          >
            <span role="img" aria-label={`AQI category: ${naqi.category}`}>{emoji}</span>
            <span>{displayCategory}</span>
          </div>
        </div>

        {/* Health message + NAQI Spectrum + sub-indices */}
        <div className="flex-1 w-full space-y-4">
          <div>
            <p className="text-white text-base font-medium leading-relaxed">{naqi.healthMessage}</p>
            <p className="text-gray-400 text-sm mt-1">
              Dominant pollutant: <strong className="text-white">{naqi.dominantPollutant}</strong>{" "}
              <span className="text-gray-400">(CPCB NAQI)</span>
            </p>
          </div>

          {/* CPCB NAQI 0-500 Scale Spectrum */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-3">
            <div className="flex justify-between text-[10px] text-gray-400 mb-1.5">
              <span>CPCB NAQI Scale</span>
              <span>0 (Good) — 500 (Severe)</span>
            </div>
            <div className="relative h-2.5 rounded-full overflow-hidden flex">
              {NAQI_BANDS.map((b) => (
                <div
                  key={b.label}
                  style={{ width: b.width, backgroundColor: b.color }}
                  className="h-full opacity-85"
                  title={`${b.label}: ${b.range}`}
                />
              ))}
              {/* Active marker */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_8px_#fff] rounded-full transition-all duration-700"
                style={{ left: `calc(${markerLeftPct}% - 2px)` }}
                aria-hidden="true"
              />
            </div>
            <div className="flex justify-between text-[10px] text-gray-400 mt-1">
              <span>0</span>
              <span>100</span>
              <span>200</span>
              <span>300</span>
              <span>400</span>
              <span>500</span>
            </div>
          </div>

          {/* Sub-indices mini bars */}
          <div className="flex flex-wrap gap-2">
            {Object.entries(naqi.subIndices)
              .sort((a, b) => b[1] - a[1])
              .slice(0, 4)
              .map(([k, v]) => {
                const pct = Math.min((v / 500) * 100, 100);
                return (
                  <div key={k} className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-2.5 py-1.5">
                    <span className="text-xs text-gray-300 font-mono">{k}</span>
                    <div className="w-14 h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full rounded-full bg-blue-400" style={{ width: `${Math.max(4, pct)}%` }} />
                    </div>
                    <span className="text-xs text-white font-semibold">{v}</span>
                  </div>
                );
              })}
          </div>
        </div>
      </div>

      {/* Pollutant Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
        <PollutantBar label="PM2.5" value={pm25} unit="µg/m³" limit={60} subLabel="24h limit: 60" colorClass="bg-gradient-to-r from-blue-500 to-cyan-400" />
        <PollutantBar label="PM10" value={pm10} unit="µg/m³" limit={100} subLabel="24h limit: 100" colorClass="bg-gradient-to-r from-violet-500 to-purple-400" />
        <PollutantBar label="NO₂" value={no2} unit="µg/m³" limit={80} subLabel="24h limit: 80" colorClass="bg-gradient-to-r from-orange-500 to-amber-400" />
        <PollutantBar label="Temp" value={temperature} unit="°C" limit={999} subLabel="Ambient" colorClass="bg-gradient-to-r from-rose-500 to-pink-400" />
      </div>

      {/* Weather chips */}
      <div className="flex flex-wrap gap-2 mb-4">
        <WeatherChip icon="💧" label={`Humidity ${humidity}%`} />
        <WeatherChip icon="💨" label={`Wind ${windSpeed} km/h`} hint={dispersionHint} />
      </div>

      {/* Data footer */}
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-400 border-t border-white/10 pt-3">
        <span>📡 Source: <strong className="text-gray-200">{source}</strong></span>
        <span>🕐 Fetched: <strong className="text-gray-200">{fetchedAt} IST</strong></span>
        <span className="text-emerald-300 font-medium flex items-center gap-1">
          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
          Real-time verified telemetry
        </span>
      </div>
    </section>
  );
}
