"use client";

import { useState } from "react";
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

function formatHour(hour: number): string {
  if (hour === 0) return "12 AM";
  if (hour === 12) return "12 PM";
  return hour > 12 ? `${hour - 12} PM` : `${hour} AM`;
}

function getPM25Status(val: number): { label: string; color: string } {
  if (val <= 30) return { label: "Good", color: "#22c55e" };
  if (val <= 60) return { label: "Satisfactory", color: "#84cc16" };
  if (val <= 90) return { label: "Moderate", color: "#eab308" };
  if (val <= 120) return { label: "Poor", color: "#f97316" };
  if (val <= 250) return { label: "Very Poor", color: "#ef4444" };
  return { label: "Severe", color: "#a855f7" };
}

export default function PM25Chart({ hourly, windows, lang = "en" }: PM25ChartProps) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  if (!hourly.time || hourly.time.length === 0) return null;

  const vals = hourly.pm2_5.slice(0, 48).map((v) => v ?? 0);
  const winds = hourly.wind_speed_10m ? hourly.wind_speed_10m.slice(0, 48).map((v) => v ?? 0) : [];
  const times = hourly.time.slice(0, 48);

  const peakVal = Math.max(...vals);
  const minVal = Math.min(...vals);
  const peakIdx = vals.indexOf(peakVal);
  const maxY = Math.max(peakVal * 1.15, 35);

  // Proportional SVG coordinate space (avoids stretched text/circles!)
  const width = 720;
  const height = 190;
  const padLeft = 36;
  const padRight = 14;
  const padTop = 18;
  const padBottom = 14;
  const chartW = width - padLeft - padRight;
  const chartH = height - padTop - padBottom;

  const toX = (i: number) => (vals.length > 1 ? padLeft + (i / (vals.length - 1)) * chartW : padLeft);
  const toY = (v: number) => padTop + chartH - (v / maxY) * chartH;

  const points = vals.map((v, i) => `${toX(i).toFixed(1)},${toY(v).toFixed(1)}`).join(" L ");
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
        label: w.startIST,
      };
    })
    .filter(Boolean) as Array<{ x1: number; x2: number; quality: string; label: string }>;

  const thresholds = [
    { value: 15, label: "WHO 15", color: "#22c55e", dash: "4,4" },
    { value: 60, label: "CPCB 60", color: "#f97316", dash: "6,4" },
  ];

  const tickIndices = [0, 6, 12, 18, 24, 30, 36, 42, 47];
  const inspectedIdx = hoverIdx ?? peakIdx;
  const inspectedVal = vals[inspectedIdx] ?? 0;
  const inspectedHour = times[inspectedIdx] ? extractHourFromISO(times[inspectedIdx]) : 0;
  const inspectedDay = inspectedIdx < 24 ? "Day 1" : "Day 2";
  const inspectedStatus = getPM25Status(inspectedVal);
  const inspectedWind = winds[inspectedIdx] ?? 0;

  return (
    <section
      aria-label="48-hour PM2.5 trend chart"
      className="glass-card p-5 animate-fade-in-up"
      style={{ animationDelay: "0.1s" }}
    >
      {/* Header + Interactive HUD */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="font-bold text-white text-sm">
            {lang === "hi" ? "📈 48 घंटे PM2.5 पूर्वानुमान (IST)" : "📈 48h PM2.5 Forecast (IST)"}
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">
            {lang === "hi" ? "ग्राफ़ पर किसी भी समय पर कर्सर ले जाएं" : "Hover or tap chart points to inspect hourly PM2.5 & wind"}
          </p>
        </div>

        {/* Live Readout Pill */}
        <div className="flex items-center gap-2.5 bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 text-xs">
          <span className="text-gray-400">
            {hoverIdx !== null ? `${inspectedDay} · ${formatHour(inspectedHour)}` : `Peak · ${formatHour(inspectedHour)}`}
          </span>
          <span className="font-bold text-white">{inspectedVal.toFixed(1)} µg/m³</span>
          <span
            className="px-2 py-0.5 rounded-full text-[10px] font-semibold"
            style={{ backgroundColor: `${inspectedStatus.color}25`, color: inspectedStatus.color }}
          >
            {inspectedStatus.label}
          </span>
          {inspectedWind > 0 && <span className="text-gray-400 hidden sm:inline">💨 {inspectedWind.toFixed(1)} km/h</span>}
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 text-xs text-gray-400 mb-3">
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-3 h-2.5 rounded-sm bg-green-500/25 border border-green-500/50" />
          Clean window
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-4 h-0.5 bg-blue-400 rounded" />
          PM2.5 µg/m³
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-4 h-0 border-t border-dashed border-green-500" />
          WHO 24h (15)
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-4 h-0 border-t border-dashed border-orange-500" />
          CPCB Safe (60)
        </span>
      </div>

      {/* SVG Chart (Proportional ViewBox = Crisp Text & Geometry) */}
      <div className="relative select-none" onMouseLeave={() => setHoverIdx(null)}>
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto overflow-visible"
          role="img"
          aria-label={`PM2.5 forecast over 48 hours, peak ${peakVal.toFixed(0)} µg/m³`}
        >
          <defs>
            <linearGradient id="pm25gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.02" />
            </linearGradient>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#818cf8" />
              <stop offset="50%" stopColor="#60a5fa" />
              <stop offset="100%" stopColor="#34d399" />
            </linearGradient>
            <filter id="chartGlow">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>

          {/* Horizontal Y-Axis gridlines */}
          {[0, 0.5, 1].map((frac) => {
            const val = maxY * frac;
            const y = toY(val);
            return (
              <g key={frac}>
                <line x1={padLeft} y1={y} x2={width - padRight} y2={y} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                <text x={padLeft - 6} y={y + 3} fill="rgba(255,255,255,0.4)" fontSize="10" textAnchor="end">
                  {val.toFixed(0)}
                </text>
              </g>
            );
          })}

          {/* Clean window bands */}
          {windowBands.map((band, i) => (
            <rect
              key={i}
              x={band.x1}
              y={padTop}
              width={Math.max(10, band.x2 - band.x1)}
              height={chartH}
              fill={band.quality === "Good" ? "rgba(34,197,94,0.16)" : "rgba(132,204,22,0.11)"}
              rx="4"
            />
          ))}

          {/* Threshold lines */}
          {thresholds.map((t) =>
            t.value <= maxY ? (
              <g key={t.label}>
                <line
                  x1={padLeft}
                  y1={toY(t.value)}
                  x2={width - padRight}
                  y2={toY(t.value)}
                  stroke={t.color}
                  strokeWidth="1.2"
                  strokeDasharray={t.dash}
                  opacity="0.7"
                />
                <text x={width - padRight - 2} y={toY(t.value) - 4} fill={t.color} fontSize="10" fontWeight="600" textAnchor="end" opacity="0.9">
                  {t.label}
                </text>
              </g>
            ) : null
          )}

          {/* Area fill */}
          <path
            d={`${pathD} L ${toX(vals.length - 1).toFixed(1)},${padTop + chartH} L ${padLeft},${padTop + chartH} Z`}
            fill="url(#pm25gradient)"
          />

          {/* Trend Line */}
          <path
            d={pathD}
            fill="none"
            stroke="url(#lineGradient)"
            strokeWidth="2.6"
            strokeLinejoin="round"
            strokeLinecap="round"
            filter="url(#chartGlow)"
            className="animate-line-draw"
          />

          {/* Peak marker */}
          {peakIdx >= 0 && (
            <g>
              <circle cx={toX(peakIdx)} cy={toY(peakVal)} r="4" fill="#f97316" stroke="#0a0f1e" strokeWidth="1.5" />
              <text
                x={Math.min(Math.max(toX(peakIdx), padLeft + 24), width - padRight - 24)}
                y={Math.max(toY(peakVal) - 8, 11)}
                fill="#fdba74"
                fontSize="10.5"
                fontWeight="700"
                textAnchor="middle"
              >
                Peak {peakVal.toFixed(0)}
              </text>
            </g>
          )}

          {/* Interactive hover crosshair */}
          {hoverIdx !== null && (
            <g pointerEvents="none">
              <line
                x1={toX(hoverIdx)}
                y1={padTop}
                x2={toX(hoverIdx)}
                y2={padTop + chartH}
                stroke="rgba(255,255,255,0.35)"
                strokeWidth="1.2"
                strokeDasharray="3,3"
              />
              <circle
                cx={toX(hoverIdx)}
                cy={toY(vals[hoverIdx])}
                r="5.5"
                fill={inspectedStatus.color}
                stroke="#ffffff"
                strokeWidth="2"
              />
            </g>
          )}

          {/* Invisible hit columns for smooth pointer interaction */}
          {vals.map((_, i) => {
            const colW = chartW / Math.max(vals.length - 1, 1);
            return (
              <rect
                key={i}
                x={toX(i) - colW / 2}
                y={padTop}
                width={colW}
                height={chartH}
                fill="transparent"
                className="cursor-crosshair"
                onMouseEnter={() => setHoverIdx(i)}
                onTouchStart={() => setHoverIdx(i)}
              />
            );
          })}
        </svg>
      </div>

      {/* Time axis */}
      <div className="flex justify-between text-[11px] text-gray-400 mt-1.5 pl-8 pr-2">
        {tickIndices.map((i) => {
          const t = times[i];
          if (!t) return null;
          const hour = extractHourFromISO(t);
          const display = hour === 0 ? "12am" : hour === 12 ? "12pm" : hour > 12 ? `${hour - 12}pm` : `${hour}am`;
          return <span key={i}>{display}</span>;
        })}
      </div>

      {/* Stats pills */}
      <div className="mt-4 flex flex-wrap gap-2.5">
        <div className="flex items-center gap-1.5 bg-orange-500/10 border border-orange-500/25 rounded-lg px-3 py-1.5">
          <span className="text-orange-300 text-xs font-medium">▲ 48h Peak:</span>
          <span className="text-white font-bold text-xs">{peakVal.toFixed(0)} µg/m³</span>
        </div>
        <div className="flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/25 rounded-lg px-3 py-1.5">
          <span className="text-emerald-300 text-xs font-medium">▼ 48h Lowest:</span>
          <span className="text-white font-bold text-xs">{minVal.toFixed(0)} µg/m³</span>
        </div>
        <div className="flex items-center gap-1.5 bg-blue-500/10 border border-blue-500/25 rounded-lg px-3 py-1.5">
          <span className="text-blue-300 text-xs font-medium">WHO 24h:</span>
          <span className="text-white font-bold text-xs">15 µg/m³</span>
        </div>
      </div>
    </section>
  );
}
