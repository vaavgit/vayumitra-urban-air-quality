"use client";

import { memo, useMemo, useState } from "react";
import { calcPurifierPerformance } from "@/lib/aqi/impactCalculator";

interface CADRCalculatorProps {
  defaultAreaSqft?: number;
  defaultCadrCfm?: number;
}

/**
 * Interactive ASHRAE 5 ACH room purifier CADR calculator computing achieved air changes
 * per hour, 80% PM2.5 smoke clearance duration, and CFM deficit from live sliders.
 */
const CADRCalculator = memo(function CADRCalculator({
  defaultAreaSqft = 200,
  defaultCadrCfm = 150,
}: CADRCalculatorProps) {
  const [areaSqft, setAreaSqft] = useState(Math.min(600, Math.max(80, defaultAreaSqft)));
  const [purifierCadr, setPurifierCadr] = useState(Math.min(500, Math.max(40, defaultCadrCfm)));

  const perf = useMemo(
    () => calcPurifierPerformance(areaSqft, purifierCadr),
    [areaSqft, purifierCadr]
  );

  return (
    <div className="glass-card p-4 sm:p-5 border border-sky-200/80 bg-gradient-to-br from-sky-50/70 via-white/90 to-white">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
            <span aria-hidden="true">🌬️</span>
            <span>Interactive Room CADR &amp; Clearance Calculator</span>
          </h4>
          <p className="text-xs text-slate-600 mt-0.5">
            ASHRAE 5 ACH sizing (9 ft ceiling height) — adjust your room size and purifier rating
          </p>
        </div>
        <span
          className={`text-xs font-bold px-2.5 py-1 rounded-full border ${
            perf.isOptimal
              ? "bg-emerald-50 text-emerald-900 border-emerald-200"
              : "bg-amber-50 text-amber-900 border-amber-200"
          }`}
        >
          {perf.isOptimal
            ? "✅ Meets 5 ACH Target"
            : `⚠️ Short by ${perf.cadrDeficitCfm} CFM`}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div className="bg-white/90 border border-slate-200 rounded-xl p-3">
          <div className="flex justify-between text-xs mb-1.5">
            <label htmlFor="cadr-room-area" className="font-semibold text-slate-700">
              Room Floor Area
            </label>
            <span className="font-bold text-slate-900">{areaSqft} sq ft</span>
          </div>
          <input
            id="cadr-room-area"
            type="range"
            min={80}
            max={600}
            step={10}
            value={areaSqft}
            onChange={(e) => setAreaSqft(Number(e.target.value))}
            className="w-full accent-slate-900 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-600 mt-1" aria-hidden="true">
            <span>80 sq ft (Study)</span>
            <span>600 sq ft (Hall)</span>
          </div>
        </div>

        <div className="bg-white/90 border border-slate-200 rounded-xl p-3">
          <div className="flex justify-between text-xs mb-1.5">
            <label htmlFor="cadr-purifier-cfm" className="font-semibold text-slate-700">
              Purifier / Box-Fan CADR
            </label>
            <span className="font-bold text-slate-900">{purifierCadr} CFM</span>
          </div>
          <input
            id="cadr-purifier-cfm"
            type="range"
            min={40}
            max={500}
            step={10}
            value={purifierCadr}
            onChange={(e) => setPurifierCadr(Number(e.target.value))}
            className="w-full accent-slate-900 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-600 mt-1" aria-hidden="true">
            <span>40 CFM (Mini)</span>
            <span>500 CFM (Large HEPA)</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2.5 text-center">
        <div className="bg-white/95 border border-slate-200 rounded-xl p-2.5">
          <div className="text-[11px] text-slate-600 font-medium">Target CADR (5 ACH)</div>
          <div className="text-sm sm:text-base font-extrabold text-slate-900 mt-0.5">{perf.targetCadrCfm} CFM</div>
        </div>
        <div className="bg-white/95 border border-slate-200 rounded-xl p-2.5">
          <div className="text-[11px] text-slate-600 font-medium">Effective ACH</div>
          <div className="text-sm sm:text-base font-extrabold text-slate-900 mt-0.5">{perf.achievedAch} ACH</div>
        </div>
        <div className="bg-white/95 border border-slate-200 rounded-xl p-2.5">
          <div className="text-[11px] text-slate-600 font-medium">80% PM2.5 Clearance</div>
          <div className="text-sm sm:text-base font-extrabold text-slate-900 mt-0.5">{perf.clearanceMins80Pct} mins</div>
        </div>
      </div>
    </div>
  );
});

export default CADRCalculator;
