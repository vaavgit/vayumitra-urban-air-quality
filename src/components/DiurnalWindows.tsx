"use client";

import type { DiurnalWindow } from "@/lib/types";

interface DiurnalWindowsProps {
  windows: DiurnalWindow[];
  lang?: "en" | "hi";
}

const RANK_CONFIG = [
  { medal: "🥇", enLabel: "Best Window", hiLabel: "सर्वश्रेष्ठ समय", ring: "from-green-400 to-emerald-500", badge: "bg-green-500/20 border-green-500/40 text-green-300", glow: "rgba(34,197,94,0.22)" },
  { medal: "🥈", enLabel: "2nd Window",  hiLabel: "दूसरा समय",       ring: "from-blue-400 to-cyan-500",    badge: "bg-blue-500/20 border-blue-500/40 text-blue-300",   glow: "rgba(59,130,246,0.20)" },
  { medal: "🥉", enLabel: "3rd Window",  hiLabel: "तीसरा समय",       ring: "from-violet-400 to-purple-500", badge: "bg-violet-500/20 border-violet-500/40 text-violet-300", glow: "rgba(139,92,246,0.20)" },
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
  const m = toXY(minuteAngle, r * 0.7);

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      <circle cx={cx} cy={cy} r={r} fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
      {[0, 3, 6, 9].map((n) => {
        const a = (n / 12) * 360 - 90;
        const p = toXY(a, r * 0.82);
        return <circle key={n} cx={p.x} cy={p.y} r="1" fill="rgba(255,255,255,0.35)" />;
      })}
      <line x1={cx} y1={cy} x2={h.x} y2={h.y} stroke="white" strokeWidth="2" strokeLinecap="round" />
      <line x1={cx} y1={cy} x2={m.x} y2={m.y} stroke="rgba(255,255,255,0.65)" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx={cx} cy={cy} r="2" fill="white" />
    </svg>
  );
}

export default function DiurnalWindows({ windows, lang = "en" }: DiurnalWindowsProps) {
  if (!windows || windows.length === 0) return null;

  return (
    <section aria-label="Clean Air Windows" className="glass-card p-5 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
        <div>
          <h3 className="font-bold text-white text-sm flex items-center gap-2">
            <span className="text-lg">🪟</span>
            {lang === "hi" ? "स्वच्छ हवा के समय (अगले 48 घंटे IST)" : "Clean Air Windows (Upcoming 48h IST)"}
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">
            {lang === "hi" ? "खिड़कियां खोलने या बाहर निकलने के लिए सबसे कम PM2.5 समय" : "Lowest-PM2.5 windows to ventilate your home or schedule outdoor errands"}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {windows.map((w, i) => {
          const cfg = RANK_CONFIG[i] ?? RANK_CONFIG[2];
          return (
            <div
              key={i}
              className="relative rounded-2xl border border-white/10 p-4 overflow-hidden transition-all hover:scale-[1.015] hover:border-white/20 hover:shadow-lg"
              style={{
                background: `linear-gradient(135deg, ${cfg.glow}, rgba(255,255,255,0.03))`,
                boxShadow: i === 0 ? `0 0 24px ${cfg.glow}` : undefined,
              }}
            >
              {/* Rank badge */}
              <div className="flex items-center justify-between mb-3">
                <span className="text-lg" aria-hidden="true">{cfg.medal}</span>
                <div className="flex items-center gap-1.5">
                  {w.dayLabel && (
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${cfg.badge}`}>
                      {w.dayLabel}
                    </span>
                  )}
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                      w.quality === "Good"
                        ? "bg-green-500/20 border-green-500/40 text-green-300"
                        : w.quality === "Fair"
                          ? "bg-yellow-500/20 border-yellow-500/40 text-yellow-300"
                          : "bg-red-500/20 border-red-500/40 text-red-300"
                    }`}
                  >
                    {w.quality}
                  </span>
                </div>
              </div>

              {/* Clock + time */}
              <div className="flex items-center gap-3 mb-3">
                <ClockIcon hour={w.startHour} size={44} />
                <div>
                  <div className="text-white font-bold text-base sm:text-lg leading-tight">
                    {w.startIST} – {w.endIST}
                  </div>
                  <div className="text-gray-400 text-xs">{lang === "hi" ? cfg.hiLabel : cfg.enLabel}</div>
                </div>
              </div>

              {/* Stats */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-400">{lang === "hi" ? "औसत PM2.5" : "Avg PM2.5"}</span>
                  <span className="text-white font-semibold">{w.avgPM25} µg/m³</span>
                </div>
                {w.avgWindSpeed > 0 && (
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-400">{lang === "hi" ? "हवा की गति" : "Wind speed"}</span>
                    <span className="text-white font-semibold">{w.avgWindSpeed} km/h</span>
                  </div>
                )}
                <div className="pt-1.5 text-xs text-gray-200 leading-snug border-t border-white/10">{w.label}</div>
              </div>

              {i === 0 && (
                <div className={`absolute -bottom-6 -right-6 w-20 h-20 rounded-full bg-gradient-to-br ${cfg.ring} opacity-10 pointer-events-none`} />
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
