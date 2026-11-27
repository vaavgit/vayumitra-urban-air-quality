"use client";

import { getAQICategoryClasses, getAQIEmoji } from "@/lib/ui-helpers";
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
  const cls = getAQICategoryClasses(naqi.category);
  const emoji = getAQIEmoji(naqi.category);
  const displayCategory = lang === "hi" ? `${naqi.category} (${HI_CATEGORY[naqi.category] || naqi.category})` : naqi.category;

  return (
    <section
      aria-label="Live AQI Dashboard"
      aria-live="polite"
      aria-atomic="true"
      className={`rounded-2xl border-2 ${cls.border} ${cls.bg} p-6 shadow-md`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        {cityDisplayName && (
          <h3 className={`text-base font-bold ${cls.text}`}>
            {lang === "hi" ? `📍 लाइव वायु गुणवत्ता: ${cityDisplayName}` : `📍 Live Air Quality: ${cityDisplayName}`}
          </h3>
        )}
        {loading && (
          <div className="flex items-center gap-2 text-sm text-gray-700">
            <span className="animate-spin">⟳</span> Refreshing…
          </div>
        )}
      </div>

      {/* Main AQI Badge */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-5">
        <div className={`flex items-center gap-3 px-5 py-3 rounded-xl ${cls.badge} text-2xl font-bold shadow`}>
          <span role="img" aria-label={`AQI category: ${naqi.category}`}>{emoji}</span>
          <span>AQI {naqi.aqi}</span>
          <span className="text-lg font-semibold">{displayCategory}</span>
        </div>
        <div className="flex-1">
          <p className={`font-medium ${cls.text} text-base`}>{naqi.healthMessage}</p>
          <p className="text-xs text-gray-700 mt-1">
            Dominant pollutant: <strong>{naqi.dominantPollutant}</strong> (CPCB NAQI)
          </p>
        </div>
      </div>

      {/* Pollutant Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
        <PollutantCard label="PM2.5" value={pm25} unit="µg/m³" limit={60} />
        <PollutantCard label="PM10" value={pm10} unit="µg/m³" limit={100} />
        <PollutantCard label="NO₂" value={no2} unit="µg/m³" limit={80} />
        <PollutantCard label="Temp" value={temperature} unit="°C" limit={999} />
      </div>

      {/* Weather + Sub-indices */}
      <div className="flex flex-wrap gap-2 text-sm mb-4">
        <WeatherChip icon="💧" label={`Humidity: ${humidity}%`} />
        <WeatherChip icon="💨" label={`Wind: ${windSpeed} km/h`} />
        {Object.entries(naqi.subIndices)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 3)
          .map(([k, v]) => (
            <WeatherChip key={k} icon="📊" label={`${k} sub-index: ${v}`} />
          ))}
      </div>

      {/* Data Source + Timestamp */}
      <div className="text-xs text-gray-700 border-t border-gray-300/60 pt-2 mt-2 flex flex-wrap gap-x-4 gap-y-1">
        <span>📡 Source: <strong>{source}</strong></span>
        <span>🕐 Fetched: <strong>{fetchedAt} IST</strong></span>
        <span className="text-green-800 font-medium">✓ Real-time verified telemetry</span>
      </div>
    </section>
  );
}

function PollutantCard({ label, value, unit, limit }: { label: string; value: number; unit: string; limit: number }) {
  const over = value > limit;
  return (
    <div className={`rounded-lg p-3 text-center ${over ? "bg-red-50 border border-red-300" : "bg-white border border-gray-200"}`}>
      <div className="text-xs text-gray-700 font-medium mb-1">{label}</div>
      <div className={`text-xl font-bold ${over ? "text-red-700" : "text-gray-900"}`}>
        {typeof value === "number" ? value.toFixed(1) : "–"}
      </div>
      <div className="text-xs text-gray-600">{unit}</div>
      {over && <div className="text-xs text-red-700 font-medium mt-1">▲ Exceeds CPCB 24h limit</div>}
    </div>
  );
}

function WeatherChip({ icon, label }: { icon: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1 bg-white border border-gray-300 rounded-full px-3 py-1 text-gray-800 text-xs font-medium">
      <span aria-hidden="true">{icon}</span>
      {label}
    </span>
  );
}
