"use client";

import { memo, useMemo } from "react";
import { getAQICategoryClasses, getAQIEmoji } from "@/lib/ui-helpers";
import { assessInversionRisk } from "@/lib/aqi/impactCalculator";
import { LandmarkIcon, resolveCityLandmark } from "@/components/CityLandmarks";
import type { CPCBIndex } from "@/lib/types";

interface AQIDashboardProps {
  cityDisplayName?: string;
  stateName?: string;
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
  { label: "Good", range: "0–50", color: "#10b981", width: "10%" },
  { label: "Satisfactory", range: "51–100", color: "#84cc16", width: "10%" },
  { label: "Moderate", range: "101–200", color: "#eab308", width: "20%" },
  { label: "Poor", range: "201–300", color: "#ea580c", width: "20%" },
  { label: "Very Poor", range: "301–400", color: "#e11d48", width: "20%" },
  { label: "Severe", range: "401–500", color: "#9333ea", width: "20%" },
];

function getAQIRingColor(category: string): { stroke: string; glow: string; pillBg: string; pillText: string; pillBorder: string } {
  const map: Record<string, { stroke: string; glow: string; pillBg: string; pillText: string; pillBorder: string }> = {
    Good:         { stroke: "#10b981", glow: "rgba(16,185,129,0.22)",  pillBg: "bg-emerald-50", pillText: "text-emerald-800", pillBorder: "border-emerald-200" },
    Satisfactory: { stroke: "#84cc16", glow: "rgba(132,204,22,0.22)",  pillBg: "bg-lime-50",    pillText: "text-lime-800",    pillBorder: "border-lime-200" },
    Moderate:     { stroke: "#eab308", glow: "rgba(234,179,8,0.22)",   pillBg: "bg-amber-50",   pillText: "text-amber-900",   pillBorder: "border-amber-200" },
    Poor:         { stroke: "#ea580c", glow: "rgba(234,88,12,0.22)",   pillBg: "bg-orange-50",  pillText: "text-orange-900",  pillBorder: "border-orange-200" },
    "Very Poor":  { stroke: "#e11d48", glow: "rgba(225,29,72,0.22)",   pillBg: "bg-rose-50",    pillText: "text-rose-900",    pillBorder: "border-rose-200" },
    Severe:       { stroke: "#9333ea", glow: "rgba(147,51,234,0.22)",  pillBg: "bg-purple-50",  pillText: "text-purple-900",  pillBorder: "border-purple-200" },
  };
  return map[category] ?? { stroke: "#475569", glow: "rgba(71,85,105,0.18)", pillBg: "bg-slate-100", pillText: "text-slate-800", pillBorder: "border-slate-200" };
}

function AQIRingGauge({ aqi, category }: { aqi: number; category: string }) {
  const r = 54;
  const cx = 70;
  const cy = 70;
  const totalAngle = 240;
  const circumference = 2 * Math.PI * r;
  const arcLen = (totalAngle / 360) * circumference;
  const fraction = Math.min(Math.max(aqi, 0) / 500, 1);
  const filled = fraction * arcLen;
  const { stroke, glow } = getAQIRingColor(category);

  return (
    <svg viewBox="0 0 140 140" className="w-28 h-28" aria-hidden="true">
      <circle cx={cx} cy={cy} r={62} fill="none" stroke="rgba(15,23,42,0.04)" strokeWidth="1" />
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke="#e2e8f0"
        strokeWidth="9"
        strokeLinecap="round"
        strokeDasharray={`${arcLen} ${circumference}`}
        transform={`rotate(150 ${cx} ${cy})`}
      />
      {aqi > 0 && (
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke={stroke}
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={`${filled} ${circumference}`}
          transform={`rotate(150 ${cx} ${cy})`}
          style={{
            filter: `drop-shadow(0 2px 6px ${glow})`,
            transition: "stroke-dasharray 1.1s cubic-bezier(0.4,0,0.2,1)",
          }}
        />
      )}
      <text x={cx} y={cy - 4} textAnchor="middle" fill="#0f172a" fontSize="28" fontWeight="800" fontFamily="inherit">
        {aqi}
      </text>
      <text x={cx} y={cy + 14} textAnchor="middle" fill="#334155" fontSize="9.5" fontWeight="700" letterSpacing="1" fontFamily="inherit">
        NAQI
      </text>
      <text x={cx} y={cy + 27} textAnchor="middle" fill="#475569" fontSize="8" fontFamily="inherit">
        / 500
      </text>
    </svg>
  );
}

function PollutantCard({
  label,
  value,
  unit,
  limit,
  subLabel,
  barColor,
}: {
  label: string;
  value: number;
  unit: string;
  limit: number;
  subLabel: string;
  barColor: string;
}) {
  const pct = limit < 500 ? Math.min((value / (limit * 2)) * 100, 100) : Math.min((value / 45) * 100, 100);
  const over = value > limit;

  return (
    <div
      className={`rounded-xl p-2.5 sm:p-3 transition-colors border ${
        over
          ? "bg-rose-50/75 border-rose-200 hover:bg-rose-50"
          : "bg-white/85 border-slate-200/80 hover:border-slate-300 hover:bg-white"
      }`}
    >
      <div className="flex items-center justify-between mb-0.5">
        <span className="text-xs text-slate-700 font-semibold">{label}</span>
        {over ? (
          <span className="text-[10px] text-rose-800 font-semibold">
            <span aria-hidden="true">▲ </span>Exceeds CPCB
          </span>
        ) : (
          <span className="text-[10px] text-slate-600">{subLabel}</span>
        )}
      </div>
      <div className="flex items-baseline gap-1.5 mb-1.5">
        <span className="text-lg sm:text-xl font-bold text-slate-900">
          {typeof value === "number" ? value.toFixed(1) : "–"}
        </span>
        <span className="text-[11px] text-slate-600">{unit}</span>
      </div>
      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden" aria-hidden="true">
        <div
          className={`h-full rounded-full ${over ? "bg-rose-500" : barColor} transition-all duration-700`}
          style={{ width: `${Math.max(4, pct)}%` }}
        />
      </div>
    </div>
  );
}

function WeatherChip({ icon, label, hint }: { icon: string; label: string; hint?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 bg-white/85 border border-slate-200 rounded-full px-3 py-1.5 text-slate-700 text-xs font-medium shadow-2xs">
      <span aria-hidden="true" className="text-sm">
        {icon}
      </span>
      <span className="font-semibold text-slate-900">{label}</span>
      {hint && <span className="text-slate-600 text-[11px]">· {hint}</span>}
    </span>
  );
}

/**
 * Displays real-time CPCB National AQI radial gauge, CPCB 0–500 spectrum, dominant pollutant,
 * inversion risk assessment, pollutant concentrations, humidity, wind dispersion, and WCAG `.sr-only` twins.
 */
const AQIDashboard = memo(function AQIDashboard({
  cityDisplayName,
  stateName,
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
  const cls = getAQICategoryClasses(naqi.category);
  const ringStyle = getAQIRingColor(naqi.category);
  const landmark = resolveCityLandmark(cityDisplayName, stateName);
  const displayCategory = lang === "hi" ? `${naqi.category} (${HI_CATEGORY[naqi.category] || naqi.category})` : naqi.category;
  const markerLeftPct = Math.min(Math.max((naqi.aqi / 500) * 100, 1), 99);
  const dispersionHint = windSpeed >= 12 ? "Good dispersion" : windSpeed >= 6 ? "Moderate mixing" : "Low wind — traps smog";

  const inversion = useMemo(
    () => assessInversionRisk({ windSpeedKmh: windSpeed, humidityPct: humidity, pm25 }),
    [windSpeed, humidity, pm25]
  );

  const inversionBadgeClass =
    inversion.level === "Severe"
      ? "bg-rose-50 border-rose-200 text-rose-900"
      : inversion.level === "Moderate"
        ? "bg-amber-50 border-amber-200 text-amber-900"
        : "bg-emerald-50 border-emerald-200 text-emerald-900";

  return (
    <section
      aria-label="Live AQI Dashboard"
      aria-live="polite"
      aria-atomic="true"
      className="glass-card p-3.5 sm:p-4 animate-fade-in-up relative overflow-hidden"
    >
      {/* Structured screen-reader twin for SVG radial gauge and CPCB scale */}
      <div className="sr-only" aria-label="Air quality numerical summary">
        CPCB NAQI for {cityDisplayName ?? "selected city"} is {naqi.aqi} out of 500, category {naqi.category}.
        Dominant pollutant is {naqi.dominantPollutant}. PM2.5 is {pm25.toFixed(1)} µg/m³, PM10 is {pm10.toFixed(1)} µg/m³,
        NO2 is {no2.toFixed(1)} µg/m³. Atmospheric dispersion status: {inversion.headline}.
      </div>

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        {cityDisplayName && (
          <div className="flex items-center gap-2 flex-wrap">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
            <h3 className="text-sm sm:text-base font-bold text-slate-900">
              {lang === "hi" ? `लाइव वायु गुणवत्ता: ${cityDisplayName}` : `Live Air Quality: ${cityDisplayName}`}
            </h3>
            <span className="text-[10px] text-emerald-900 font-semibold bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
              LIVE
            </span>
          </div>
        )}
        <div className="flex items-center gap-3 text-xs text-slate-600 font-medium">
          {loading && (
            <span className="flex items-center gap-1.5 text-slate-700">
              <span className="animate-spin text-slate-900" aria-hidden="true">◌</span>
              Refreshing…
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 text-slate-700">
            <span className="w-5 h-3.5 shrink-0 inline-block opacity-75">
              <LandmarkIcon city={cityDisplayName || ""} stateName={stateName} stroke="#334155" strokeWidth={2} />
            </span>
            <span>
              {landmark.monumentName} <span className="hidden md:inline text-slate-600">· {landmark.tagline}</span>
            </span>
          </span>
        </div>
      </div>

      {/* Main AQI section */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-5 mb-2.5">
        <div className="flex flex-col items-center gap-1.5 shrink-0">
          <AQIRingGauge aqi={naqi.aqi} category={naqi.category} />
          <div
            className={`inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-bold border ${ringStyle.pillBg} ${ringStyle.pillText} ${ringStyle.pillBorder}`}
          >
            <span role="img" aria-label={`AQI category: ${naqi.category}`}>
              {emoji}
            </span>
            <span>{displayCategory}</span>
          </div>
        </div>

        <div className="flex-1 w-full space-y-2.5">
          <div className={`rounded-xl border px-3.5 py-2.5 ${cls.bg} ${cls.border}`}>
            <p className={`text-sm font-semibold leading-snug ${cls.text}`}>{naqi.healthMessage}</p>
            <div className="flex flex-wrap items-center justify-between gap-2 mt-1">
              <p className="text-xs text-slate-700">
                Dominant pollutant: <strong className="text-slate-900">{naqi.dominantPollutant}</strong>{" "}
                <span className="text-slate-600">(CPCB NAQI)</span>
              </p>
              <span
                className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full border ${inversionBadgeClass}`}
                title={inversion.detail}
              >
                <span aria-hidden="true">{inversion.level === "Severe" ? "⚠️" : inversion.level === "Moderate" ? "🌫️" : "🍃"}</span>
                <span>{inversion.headline}</span>
              </span>
            </div>
          </div>

          {/* CPCB NAQI 0-500 Scale Spectrum */}
          <div className="bg-white/80 border border-slate-200/80 rounded-xl px-3 py-2">
            <div className="flex justify-between text-[10px] text-slate-600 mb-1 font-medium">
              <span>CPCB NAQI Scale</span>
              <span>0 (Good) — 500 (Severe)</span>
            </div>
            <div
              className="relative h-2 rounded-full overflow-hidden flex bg-slate-100"
              role="img"
              aria-label={`CPCB NAQI position: ${naqi.aqi} out of 500 (${naqi.category})`}
            >
              {NAQI_BANDS.map((b) => (
                <div
                  key={b.label}
                  style={{ width: b.width, backgroundColor: b.color }}
                  className="h-full opacity-85"
                  title={`${b.label}: ${b.range}`}
                />
              ))}
              <div
                className="absolute -top-0.5 -bottom-0.5 w-1.5 bg-slate-900 ring-2 ring-white rounded-full transition-all duration-700"
                style={{ left: `calc(${markerLeftPct}% - 3px)` }}
                aria-hidden="true"
              />
            </div>
            <div className="flex justify-between text-[10px] text-slate-600 mt-1 font-medium" aria-hidden="true">
              <span>0</span>
              <span>100</span>
              <span>200</span>
              <span>300</span>
              <span>400</span>
              <span>500</span>
            </div>
          </div>

          {/* Sub-indices */}
          <div className="flex flex-wrap gap-1.5">
            {Object.entries(naqi.subIndices)
              .sort((a, b) => b[1] - a[1])
              .slice(0, 4)
              .map(([k, v]) => {
                const pct = Math.min((v / 500) * 100, 100);
                return (
                  <div key={k} className="flex items-center gap-1.5 bg-white/85 border border-slate-200 rounded-lg px-2 py-1">
                    <span className="text-[11px] text-slate-700 font-mono font-medium">{k}</span>
                    <div className="w-12 h-1.5 bg-slate-100 rounded-full overflow-hidden" aria-hidden="true">
                      <div className="h-full rounded-full bg-slate-800" style={{ width: `${Math.max(4, pct)}%` }} />
                    </div>
                    <span className="text-[11px] text-slate-900 font-bold">{v}</span>
                  </div>
                );
              })}
          </div>
        </div>
      </div>

      {/* Pollutant Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-2.5">
        <PollutantCard label="PM2.5" value={pm25} unit="µg/m³" limit={60} subLabel="24h limit: 60" barColor="bg-sky-600" />
        <PollutantCard label="PM10" value={pm10} unit="µg/m³" limit={100} subLabel="24h limit: 100" barColor="bg-indigo-600" />
        <PollutantCard label="NO₂" value={no2} unit="µg/m³" limit={80} subLabel="24h limit: 80" barColor="bg-amber-600" />
        <PollutantCard label="Temp" value={temperature} unit="°C" limit={999} subLabel="Ambient" barColor="bg-teal-600" />
      </div>

      {/* Weather + Source combined compact footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 border-t border-slate-200/80 pt-2">
        <div className="flex flex-wrap gap-2">
          <WeatherChip icon="💧" label={`Humidity ${humidity}%`} />
          <WeatherChip icon="💨" label={`Wind ${windSpeed} km/h`} hint={dispersionHint} />
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span>
            <span aria-hidden="true">📡 </span>
            <strong className="text-slate-800">{source}</strong>
          </span>
          <span>
            <span aria-hidden="true">🕐 </span>
            <strong className="text-slate-800">{fetchedAt} IST</strong>
          </span>
          <span className="text-emerald-800 font-semibold flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
            Verified telemetry
          </span>
        </div>
      </div>
    </section>
  );
});

export default AQIDashboard;
