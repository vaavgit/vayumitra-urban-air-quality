"use client";

import { memo, useMemo, useState } from "react";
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

function getPM25Status(val: number): { label: string; color: string; pillBg: string; pillText: string } {
  if (val <= 30) return { label: "Good", color: "#10b981", pillBg: "#ecfdf5", pillText: "#065f46" };
  if (val <= 60) return { label: "Satisfactory", color: "#84cc16", pillBg: "#f7fee7", pillText: "#3f6212" };
  if (val <= 90) return { label: "Moderate", color: "#eab308", pillBg: "#fefce8", pillText: "#854d0e" };
  if (val <= 120) return { label: "Poor", color: "#ea580c", pillBg: "#fff7ed", pillText: "#9a3412" };
  if (val <= 250) return { label: "Very Poor", color: "#e11d48", pillBg: "#fff1f2", pillText: "#9f1239" };
  return { label: "Severe", color: "#9333ea", pillBg: "#faf5ff", pillText: "#6b21a8" };
}

/**
 * Interactive 48-hour PM2.5 SVG area chart with `.sr-only` accessibility twin,
 * clean-air window overlays, WHO/CPCB reference lines, and pointer + keyboard navigation.
 */
const PM25Chart = memo(function PM25Chart({ hourly, windows, lang = "en" }: PM25ChartProps) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const vals = useMemo(() => (hourly.time?.length ? hourly.pm2_5.slice(0, 48).map((v) => v ?? 0) : []), [hourly]);
  const winds = useMemo(
    () => (hourly.wind_speed_10m ? hourly.wind_speed_10m.slice(0, 48).map((v) => v ?? 0) : []),
    [hourly]
  );
  const times = useMemo(() => (hourly.time?.length ? hourly.time.slice(0, 48) : []), [hourly]);

  if (times.length === 0) return null;

  const peakVal = Math.max(...vals);
  const minVal = Math.min(...vals);
  const peakIdx = vals.indexOf(peakVal);
  const maxY = Math.max(peakVal * 1.15, 35);

  const width = 720;
  const height = 190;
  const padLeft = 38;
  const padRight = 14;
  const padTop = 20;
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
      };
    })
    .filter(Boolean) as Array<{ x1: number; x2: number; quality: string }>;

  const thresholds = [
    { value: 15, label: "WHO 15", color: "#059669", dash: "4,4" },
    { value: 60, label: "CPCB 60", color: "#d97706", dash: "6,4" },
  ];

  const tickIndices = [0, 6, 12, 18, 24, 30, 36, 42, 47];
  const inspectedIdx = hoverIdx ?? peakIdx;
  const inspectedVal = vals[inspectedIdx] ?? 0;
  const inspectedHour = times[inspectedIdx] ? extractHourFromISO(times[inspectedIdx]) : 0;
  const inspectedDay = inspectedIdx < 24 ? "Day 1" : "Day 2";
  const inspectedStatus = getPM25Status(inspectedVal);
  const inspectedWind = winds[inspectedIdx] ?? 0;

  const handleChartKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (vals.length === 0) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setHoverIdx((prev) => (prev === null ? 0 : Math.min(vals.length - 1, prev + 1)));
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setHoverIdx((prev) => (prev === null ? vals.length - 1 : Math.max(0, prev - 1)));
    } else if (e.key === "Home") {
      e.preventDefault();
      setHoverIdx(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setHoverIdx(vals.length - 1);
    } else if (e.key === "Escape") {
      setHoverIdx(null);
    }
  };

  return (
    <section
      aria-label="48-hour PM2.5 trend chart"
      className="glass-card p-5 animate-fade-in-up"
      style={{ animationDelay: "0.08s" }}
    >
      {/* Structured screen-reader twin per WCAG SC 1.1.1 */}
      <ul className="sr-only" aria-label="48-hour PM2.5 forecast summary">
        <li>48-hour peak PM2.5: {peakVal.toFixed(1)} micrograms per cubic meter at {formatHour(extractHourFromISO(times[peakIdx] ?? ""))}.</li>
        <li>48-hour lowest PM2.5: {minVal.toFixed(1)} micrograms per cubic meter.</li>
        {windows[0] && (
          <li>Cleanest window: {windows[0].startIST} to {windows[0].endIST} averaging {windows[0].avgPM25} micrograms per cubic meter.</li>
        )}
      </ul>

      {/* Header + Interactive HUD */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
            <span aria-hidden="true">📈</span>
            <span>{lang === "hi" ? "48 घंटे PM2.5 पूर्वानुमान (IST)" : "48h PM2.5 Forecast (IST)"}</span>
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            {lang === "hi"
              ? "ग्राफ़ पर किसी भी समय पर कर्सर या तीर कुंजी ले जाएं"
              : "Hover, tap, or use Left/Right arrow keys to inspect hourly PM2.5 & wind"}
          </p>
        </div>

        {/* Live Readout Pill */}
        <div
          aria-live={hoverIdx !== null ? "polite" : "off"}
          className="flex items-center gap-2.5 bg-white/90 border border-slate-200 rounded-xl px-3 py-1.5 text-xs shadow-2xs"
        >
          <span className="text-slate-700 font-medium">
            {hoverIdx !== null ? `${inspectedDay} · ${formatHour(inspectedHour)}` : `Peak · ${formatHour(inspectedHour)}`}
          </span>
          <span className="font-bold text-slate-900">{inspectedVal.toFixed(1)} µg/m³</span>
          <span
            className="px-2 py-0.5 rounded-full text-[10px] font-bold"
            style={{ backgroundColor: inspectedStatus.pillBg, color: inspectedStatus.pillText }}
          >
            {inspectedStatus.label}
          </span>
          {inspectedWind > 0 && (
            <span className="text-slate-600 hidden sm:inline">
              <span aria-hidden="true">💨 </span>
              {inspectedWind.toFixed(1)} km/h
            </span>
          )}
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 text-xs text-slate-700 mb-3">
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-3 h-2.5 rounded-sm bg-emerald-500/20 border border-emerald-500/40" aria-hidden="true" />
          Clean window
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-4 h-0.5 bg-slate-800 rounded" aria-hidden="true" />
          PM2.5 µg/m³
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-4 h-0 border-t border-dashed border-emerald-600" aria-hidden="true" />
          WHO 24h (15)
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-4 h-0 border-t border-dashed border-amber-600" aria-hidden="true" />
          CPCB Safe (60)
        </span>
      </div>

      {/* Crisp Interactive SVG Chart (pointer + keyboard navigable) */}
      <div
        role="region"
        aria-label="Interactive hourly PM2.5 timeline. Use Left and Right arrow keys to inspect hours."
        tabIndex={0}
        onKeyDown={handleChartKeyDown}
        onMouseLeave={() => setHoverIdx(null)}
        onBlur={() => setHoverIdx(null)}
        className="relative select-none rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/40"
      >
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="pm25lightGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0f766e" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#0f766e" stopOpacity="0.01" />
            </linearGradient>
            <linearGradient id="lightLineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="55%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#0d9488" />
            </linearGradient>
          </defs>

          {[0, 0.5, 1].map((frac) => {
            const val = maxY * frac;
            const y = toY(val);
            return (
              <g key={frac}>
                <line x1={padLeft} y1={y} x2={width - padRight} y2={y} stroke="rgba(15,23,42,0.08)" strokeWidth="1" />
                <text x={padLeft - 7} y={y + 3} fill="#475569" fontSize="10" fontWeight="500" textAnchor="end">
                  {val.toFixed(0)}
                </text>
              </g>
            );
          })}

          {windowBands.map((band, i) => (
            <rect
              key={i}
              x={band.x1}
              y={padTop}
              width={Math.max(10, band.x2 - band.x1)}
              height={chartH}
              fill={band.quality === "Good" ? "rgba(16,185,129,0.14)" : "rgba(132,204,22,0.10)"}
              rx="4"
            />
          ))}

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
                  opacity="0.75"
                />
                <text x={width - padRight - 2} y={toY(t.value) - 4} fill={t.color} fontSize="10" fontWeight="600" textAnchor="end">
                  {t.label}
                </text>
              </g>
            ) : null
          )}

          <path
            d={`${pathD} L ${toX(vals.length - 1).toFixed(1)},${padTop + chartH} L ${padLeft},${padTop + chartH} Z`}
            fill="url(#pm25lightGradient)"
          />
          <path
            d={pathD}
            fill="none"
            stroke="url(#lightLineGradient)"
            strokeWidth="2.4"
            strokeLinejoin="round"
            strokeLinecap="round"
            className="animate-line-draw"
          />

          {peakIdx >= 0 && (
            <g>
              <circle cx={toX(peakIdx)} cy={toY(peakVal)} r="4" fill="#ea580c" stroke="#ffffff" strokeWidth="1.5" />
              <text
                x={Math.min(Math.max(toX(peakIdx), padLeft + 26), width - padRight - 26)}
                y={Math.max(toY(peakVal) - 8, 12)}
                fill="#c2410c"
                fontSize="10.5"
                fontWeight="700"
                textAnchor="middle"
              >
                Peak {peakVal.toFixed(0)}
              </text>
            </g>
          )}

          {hoverIdx !== null && (
            <g pointerEvents="none">
              <line
                x1={toX(hoverIdx)}
                y1={padTop}
                x2={toX(hoverIdx)}
                y2={padTop + chartH}
                stroke="rgba(15,23,42,0.3)"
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
      <div className="flex justify-between text-[11px] text-slate-600 mt-1.5 pl-9 pr-2 font-medium" aria-hidden="true">
        {tickIndices.map((i) => {
          const t = times[i];
          if (!t) return null;
          const hour = extractHourFromISO(t);
          const display = hour === 0 ? "12am" : hour === 12 ? "12pm" : hour > 12 ? `${hour - 12}pm` : `${hour}am`;
          return <span key={i}>{display}</span>;
        })}
      </div>

      {/* Bottom Stats */}
      <div className="mt-4 flex flex-wrap gap-2.5">
        <div className="flex items-center gap-1.5 bg-orange-50 border border-orange-200 rounded-lg px-3 py-1.5">
          <span className="text-orange-800 text-xs font-medium">
            <span aria-hidden="true">▲ </span>48h Peak:
          </span>
          <span className="text-orange-950 font-bold text-xs">{peakVal.toFixed(0)} µg/m³</span>
        </div>
        <div className="flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-1.5">
          <span className="text-emerald-800 text-xs font-medium">
            <span aria-hidden="true">▼ </span>48h Lowest:
          </span>
          <span className="text-emerald-950 font-bold text-xs">{minVal.toFixed(0)} µg/m³</span>
        </div>
        <div className="flex items-center gap-1.5 bg-sky-50 border border-sky-200 rounded-lg px-3 py-1.5">
          <span className="text-sky-800 text-xs font-medium">WHO 24h Guideline:</span>
          <span className="text-sky-950 font-bold text-xs">15 µg/m³</span>
        </div>
      </div>
    </section>
  );
});

export default PM25Chart;
