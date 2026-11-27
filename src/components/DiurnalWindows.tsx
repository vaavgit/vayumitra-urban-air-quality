"use client";

import { memo } from "react";
import type { DiurnalWindow } from "@/lib/types";

interface DiurnalWindowsProps {
  windows: DiurnalWindow[];
  lang?: "en" | "hi";
}

const RANK_CONFIG = [
  {
    medal: "🥇",
    enLabel: "Best Window",
    hiLabel: "सर्वश्रेष्ठ समय",
    tint: "bg-emerald-50/70 border-emerald-200/90",
    dayBadge: "bg-emerald-100 text-emerald-900 border-emerald-200",
  },
  {
    medal: "🥈",
    enLabel: "2nd Window",
    hiLabel: "दूसरा समय",
    tint: "bg-sky-50/70 border-sky-200/90",
    dayBadge: "bg-sky-100 text-sky-900 border-sky-200",
  },
  {
    medal: "🥉",
    enLabel: "3rd Window",
    hiLabel: "तीसरा समय",
    tint: "bg-slate-50/85 border-slate-200/90",
    dayBadge: "bg-slate-100 text-slate-800 border-slate-200",
  },
];

function ClockIcon({ hour, size = 44 }: { hour: number; size?: number }) {
  const angle = ((hour % 12) / 12) * 360 - 90;
  const minuteAngle = -90;
  const r = size / 2 - 3;
  const cx = size / 2;
  const cy = size / 2;
  const toXY = (deg: number, len: number) => ({
    x: cx + Math.cos((deg * Math.PI) / 180) * len,
    y: cy + Math.sin((deg * Math.PI) / 180) * len,
  });
  const h = toXY(angle, r * 0.5);
  const m = toXY(minuteAngle, r * 0.72);

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      <circle cx={cx} cy={cy} r={r} fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      {[0, 3, 6, 9].map((n) => {
        const a = (n / 12) * 360 - 90;
        const p = toXY(a, r * 0.8);
        return <circle key={n} cx={p.x} cy={p.y} r="1" fill="#64748b" />;
      })}
      <line x1={cx} y1={cy} x2={h.x} y2={h.y} stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
      <line x1={cx} y1={cy} x2={m.x} y2={m.y} stroke="#475569" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx={cx} cy={cy} r="2" fill="#0f172a" />
    </svg>
  );
}

/**
 * Renders the top three upcoming non-overlapping 2-hour clean-air windows with analog
 * clock indicators, PM2.5 averages, and wind dispersion speed.
 */
const DiurnalWindows = memo(function DiurnalWindows({ windows, lang = "en" }: DiurnalWindowsProps) {
  if (!windows || windows.length === 0) return null;

  return (
    <section aria-label="Clean Air Windows" className="glass-card p-5 animate-fade-in-up" style={{ animationDelay: "0.14s" }}>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
            <span className="text-lg" aria-hidden="true">🪟</span>
            <span>{lang === "hi" ? "स्वच्छ हवा के समय (अगले 48 घंटे IST)" : "Clean Air Windows (Upcoming 48h IST)"}</span>
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            {lang === "hi"
              ? "खिड़कियां खोलने या बाहर निकलने के लिए सबसे कम PM2.5 समय"
              : "Lowest-PM2.5 windows to ventilate your home or schedule outdoor errands"}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        {windows.map((w, i) => {
          const cfg = RANK_CONFIG[i] ?? RANK_CONFIG[2];
          return (
            <div
              key={i}
              className={`rounded-2xl border p-4 transition-shadow hover:shadow-md ${cfg.tint}`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-lg" aria-hidden="true">{cfg.medal}</span>
                <div className="flex items-center gap-1.5">
                  {w.dayLabel && (
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${cfg.dayBadge}`}>
                      {w.dayLabel}
                    </span>
                  )}
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                      w.quality === "Good"
                        ? "bg-emerald-100 border-emerald-200 text-emerald-900"
                        : w.quality === "Fair"
                          ? "bg-amber-100 border-amber-200 text-amber-900"
                          : "bg-rose-100 border-rose-200 text-rose-900"
                    }`}
                  >
                    {w.quality}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 mb-3">
                <ClockIcon hour={w.startHour} size={44} />
                <div>
                  <div className="text-slate-900 font-bold text-base sm:text-lg leading-tight">
                    {w.startIST} – {w.endIST}
                  </div>
                  <div className="text-slate-600 text-xs">{lang === "hi" ? cfg.hiLabel : cfg.enLabel}</div>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-600">{lang === "hi" ? "औसत PM2.5" : "Avg PM2.5"}</span>
                  <span className="text-slate-900 font-semibold">{w.avgPM25} µg/m³</span>
                </div>
                {w.avgWindSpeed > 0 && (
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-600">{lang === "hi" ? "हवा की गति" : "Wind speed"}</span>
                    <span className="text-slate-900 font-semibold">{w.avgWindSpeed} km/h</span>
                  </div>
                )}
                <div className="pt-2 text-xs text-slate-700 leading-snug border-t border-slate-200/80 font-medium">
                  {w.label}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
});

export default DiurnalWindows;
