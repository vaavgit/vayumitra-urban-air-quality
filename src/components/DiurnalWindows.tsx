"use client";

import type { DiurnalWindow } from "@/lib/types";

interface DiurnalWindowsProps {
  windows: DiurnalWindow[];
  lang?: "en" | "hi";
}

export default function DiurnalWindows({ windows, lang = "en" }: DiurnalWindowsProps) {
  if (!windows || windows.length === 0) return null;

  const qualityColors: Record<string, string> = {
    Good: "bg-green-50 border-green-500 text-green-900",
    Fair: "bg-yellow-50 border-yellow-500 text-yellow-900",
    Poor: "bg-red-50 border-red-400 text-red-900",
  };

  return (
    <section aria-label="Clean Air Windows" className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm">
      <h3 className="font-semibold text-gray-800 mb-3 flex flex-wrap items-center gap-2">
        {lang === "hi" ? "🪟 स्वच्छ हवा के समय (अगले 48 घंटे IST)" : "🪟 Clean Air Windows (Upcoming 48h IST)"}
        <span className="text-xs text-gray-600 font-normal">
          {lang === "hi"
            ? "खिड़कियां खोलने या बाहर निकलने के लिए सबसे कम PM2.5 समय"
            : "Lowest-PM2.5 windows to ventilate or go outdoors"}
        </span>
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {windows.map((w, i) => (
          <div key={i} className={`rounded-xl border-2 p-3 ${qualityColors[w.quality] || "bg-gray-50 border-gray-300"}`}>
            <div className="flex items-center justify-between font-semibold text-sm mb-1">
              <span>{i === 0 ? "🥇 Best" : i === 1 ? "🥈 2nd" : "🥉 3rd"} Window</span>
              {w.dayLabel && (
                <span className="text-xs bg-white/80 px-2 py-0.5 rounded-full border border-current/20">
                  {w.dayLabel}
                </span>
              )}
            </div>
            <div className="font-bold text-base">
              {w.startIST} – {w.endIST}
            </div>
            <div className="text-xs mt-1">
              Avg PM2.5: <strong>{w.avgPM25} µg/m³</strong>
              {w.avgWindSpeed > 0 ? ` · Wind: ${w.avgWindSpeed} km/h` : ""}
            </div>
            <div className="text-xs mt-2 font-medium leading-tight">{w.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
