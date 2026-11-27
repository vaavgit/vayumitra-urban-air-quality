"use client";

import type { HourlyAQ, DiurnalWindow } from "@/lib/types";

interface PM25ChartProps {
  hourly: HourlyAQ;
  windows: DiurnalWindow[];
  lang?: "en" | "hi";
}

function extractHourFromISO(iso: string): number {
  const match = iso.match(/T(\d{2}):/);
  return match ? Number(match[1]) : 0;
}

export default function PM25Chart({ hourly, windows, lang = "en" }: PM25ChartProps) {
  if (!hourly.time || hourly.time.length === 0) return null;

  const vals = hourly.pm2_5.slice(0, 48).map((v) => v ?? 0);
  const times = hourly.time.slice(0, 48);
  const max = Math.max(...vals, 35);
  const width = 100;
  const height = 60;
  const padLeft = 0;
  const padRight = 0;
  const chartW = width - padLeft - padRight;

  const toX = (i: number) =>
    vals.length > 1 ? padLeft + (i / (vals.length - 1)) * chartW : padLeft;
  const toY = (v: number) => height - (v / max) * height;

  const points = vals.map((v, i) => `${toX(i).toFixed(2)},${toY(v).toFixed(2)}`).join(" L ");
  const pathD = `M ${points}`;

  const windowBands = windows
    .filter((w) => w.quality !== "Poor")
    .map((w) => {
      const startIdx =
        w.startIndex !== undefined
          ? w.startIndex
          : times.findIndex((t) => extractHourFromISO(t) === w.startHour);
      const endIdx =
        w.endIndex !== undefined
          ? w.endIndex
          : Math.min(startIdx + 2, vals.length - 1);
      if (startIdx < 0 || endIdx < 0 || startIdx >= vals.length) return null;
      return {
        x1: toX(startIdx),
        x2: toX(Math.min(endIdx, vals.length - 1)),
        quality: w.quality,
      };
    })
    .filter(Boolean) as Array<{ x1: number; x2: number; quality: string }>;

  const thresholds = [
    { value: 30, label: "Good", color: "#00b050" },
    { value: 60, label: "Satisfactory", color: "#92d050" },
    { value: 90, label: "Moderate", color: "#ff7c00" },
  ];

  return (
    <section aria-label="48-hour PM2.5 trend chart" className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h3 className="font-semibold text-gray-800 text-sm">
          {lang === "hi" ? "📈 48 घंटे PM2.5 पूर्वानुमान (IST)" : "📈 48h PM2.5 Forecast (IST)"}
        </h3>
        <div className="flex gap-3 text-xs text-gray-600">
          <span className="flex items-center gap-1">
            <span className="inline-block w-3 h-2 bg-green-300 rounded-sm"></span>Clean window
          </span>
          <span className="flex items-center gap-1">
            <span className="inline-block w-3 h-1 bg-blue-600 rounded"></span>PM2.5 µg/m³
          </span>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        className="w-full h-32"
        role="img"
        aria-label={`PM2.5 forecast over 48 hours, peak ${max.toFixed(0)} µg/m³`}
      >
        {windowBands.map((band, i) => (
          <rect
            key={i}
            x={band.x1}
            y={0}
            width={Math.max(1.5, band.x2 - band.x1)}
            height={height}
            fill={band.quality === "Good" ? "#00b05030" : "#92d05025"}
          />
        ))}

        {thresholds.map((t) =>
          t.value <= max ? (
            <line
              key={t.label}
              x1={padLeft}
              y1={toY(t.value)}
              x2={width - padRight}
              y2={toY(t.value)}
              stroke={t.color}
              strokeWidth="0.6"
              strokeDasharray="2,1"
              opacity="0.7"
            />
          ) : null
        )}

        <path
          d={`${pathD} L ${toX(vals.length - 1).toFixed(2)},${height} L ${padLeft},${height} Z`}
          fill="url(#pm25gradient)"
          opacity="0.3"
        />
        <path d={pathD} fill="none" stroke="#2563eb" strokeWidth="1.2" strokeLinejoin="round" />

        <defs>
          <linearGradient id="pm25gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#2563eb20" />
          </linearGradient>
        </defs>
      </svg>

      <div className="flex justify-between text-xs text-gray-600 mt-1 px-1">
        {[0, 6, 12, 18, 24, 30, 36, 42, 47].map((i) => {
          const t = times[i];
          if (!t) return null;
          const hour = extractHourFromISO(t);
          const display = hour === 0 ? "12am" : hour === 12 ? "12pm" : hour > 12 ? `${hour - 12}pm` : `${hour}am`;
          return <span key={i}>{display}</span>;
        })}
      </div>

      <div className="mt-2 text-xs text-gray-700 text-center">
        48h Peak: <strong className="text-orange-700">{Math.max(...vals).toFixed(0)} µg/m³</strong> · WHO 24h guideline: 15 µg/m³ · CPCB Moderate: &gt;60 µg/m³
      </div>
    </section>
  );
}
