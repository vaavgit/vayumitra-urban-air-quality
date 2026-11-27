"use client";

import { MonumentBackdrop, resolveCityLandmark, type RegionBiome } from "@/components/CityLandmarks";

interface CityAtmosphereProps {
  cityName: string;
  stateName?: string;
  aqi?: number;
  category?: string;
  windSpeed?: number;
}

const BIOME_PALETTE: Record<RegionBiome, { ink: string; wash: string }> = {
  himalayan: {
    ink: "#1e3a4c",
    wash: "radial-gradient(ellipse 85% 55% at 50% 18%, rgba(219, 234, 254, 0.34), transparent 72%)",
  },
  coastal: {
    ink: "#134e4a",
    wash: "radial-gradient(ellipse 85% 55% at 50% 20%, rgba(204, 251, 241, 0.30), transparent 72%)",
  },
  desert: {
    ink: "#7c2d12",
    wash: "radial-gradient(ellipse 85% 55% at 50% 20%, rgba(254, 215, 170, 0.28), transparent 72%)",
  },
  northeast: {
    ink: "#14532d",
    wash: "radial-gradient(ellipse 85% 55% at 50% 18%, rgba(209, 250, 229, 0.30), transparent 72%)",
  },
  riverine: {
    ink: "#44403c",
    wash: "radial-gradient(ellipse 85% 55% at 50% 20%, rgba(254, 243, 199, 0.24), transparent 72%)",
  },
  deccan: {
    ink: "#334155",
    wash: "radial-gradient(ellipse 85% 55% at 50% 20%, rgba(226, 232, 240, 0.26), transparent 72%)",
  },
  metro: {
    ink: "#334155",
    wash: "radial-gradient(ellipse 85% 55% at 50% 20%, rgba(241, 245, 249, 0.22), transparent 72%)",
  },
};

export interface AtmosphereTheme {
  imageSrc: string;
  imageOpacity: number;
  topWash: string;
  buildingInk: string;
  buildingOpacity: number;
  mistColorA: string;
  mistColorB: string;
  mistOpacity: number;
  breezeOpacity: number;
  moteColor: string;
  moteCount: number;
  label: string;
  dotClass: string;
}

const MOTES = Array.from({ length: 34 }, (_, i) => ({
  left: ((i * 37 + 5) % 94) + 3,
  top: ((i * 53 + 8) % 88) + 6,
  size: 2.5 + (i % 4) * 1.1,
  delay: ((i * 0.41) % 5.5).toFixed(2),
  duration: (7 + (i % 4)).toFixed(1),
}));

export function getAtmosphereTheme(category?: string, aqi = 0): AtmosphereTheme {
  switch (category) {
    case "Good":
      return {
        imageSrc: "/backdrops/clean-clouds.jpg",
        imageOpacity: 0.92,
        topWash: "linear-gradient(180deg, rgba(255,255,255,0.55) 0%, rgba(244,250,255,0.15) 45%, rgba(244,250,255,0.05) 100%)",
        buildingInk: "#0f766e",
        buildingOpacity: 0.19,
        mistColorA: "rgba(56, 189, 248, 0.14)",
        mistColorB: "rgba(16, 185, 129, 0.14)",
        mistOpacity: 0.35,
        breezeOpacity: 0.6,
        moteColor: "rgba(16, 185, 129, 0.18)",
        moteCount: 0,
        label: "Clear Sky · Fresh Breeze",
        dotClass: "bg-emerald-500",
      };
    case "Satisfactory":
      return {
        imageSrc: "/backdrops/clean-clouds.jpg",
        imageOpacity: 0.85,
        topWash: "linear-gradient(180deg, rgba(255,255,255,0.6) 0%, rgba(247,251,242,0.22) 48%, rgba(247,251,242,0.08) 100%)",
        buildingInk: "#334155",
        buildingOpacity: 0.2,
        mistColorA: "rgba(132, 204, 22, 0.12)",
        mistColorB: "rgba(56, 189, 248, 0.14)",
        mistOpacity: 0.4,
        breezeOpacity: 0.45,
        moteColor: "rgba(101, 163, 13, 0.2)",
        moteCount: 6,
        label: "Mild Morning Breeze",
        dotClass: "bg-lime-500",
      };
    case "Moderate":
      return {
        imageSrc: "/backdrops/moderate-haze.jpg",
        imageOpacity: 0.94,
        topWash: "linear-gradient(180deg, rgba(255,253,249,0.55) 0%, rgba(254,248,236,0.15) 50%, rgba(250,242,228,0.1) 100%)",
        buildingInk: "#57534e",
        buildingOpacity: 0.22,
        mistColorA: "rgba(234, 179, 8, 0.16)",
        mistColorB: "rgba(217, 119, 6, 0.12)",
        mistOpacity: 0.55,
        breezeOpacity: 0.15,
        moteColor: "rgba(180, 83, 9, 0.26)",
        moteCount: 16,
        label: "Sunlit Dusty Haze",
        dotClass: "bg-amber-500",
      };
    case "Poor":
      return {
        imageSrc: "/backdrops/smog-dust.jpg",
        imageOpacity: 0.96,
        topWash: "linear-gradient(180deg, rgba(255,251,246,0.45) 0%, rgba(255,248,240,0.08) 45%, rgba(255,244,230,0.02) 100%)",
        buildingInk: "#292524",
        buildingOpacity: 0.22,
        mistColorA: "rgba(234, 88, 12, 0.16)",
        mistColorB: "rgba(180, 83, 9, 0.15)",
        mistOpacity: 0.72,
        breezeOpacity: 0,
        moteColor: "rgba(180, 83, 9, 0.34)",
        moteCount: 24,
        label: "Dusty Winter Smog",
        dotClass: "bg-orange-500",
      };
    case "Very Poor":
      return {
        imageSrc: "/backdrops/smog-dust.jpg",
        imageOpacity: 0.98,
        topWash: "linear-gradient(180deg, rgba(255,249,245,0.4) 0%, rgba(254,235,225,0.15) 50%, rgba(245,212,200,0.12) 100%)",
        buildingInk: "#292524",
        buildingOpacity: 0.24,
        mistColorA: "rgba(225, 29, 72, 0.12)",
        mistColorB: "rgba(194, 65, 12, 0.2)",
        mistOpacity: 0.85,
        breezeOpacity: 0,
        moteColor: "rgba(154, 52, 18, 0.38)",
        moteCount: 30,
        label: "Heavy Particulate Veil",
        dotClass: "bg-rose-500",
      };
    case "Severe":
      return {
        imageSrc: "/backdrops/smog-dust.jpg",
        imageOpacity: 1,
        topWash: "linear-gradient(180deg, rgba(252,246,248,0.4) 0%, rgba(242,226,232,0.22) 55%, rgba(226,204,216,0.18) 100%)",
        buildingInk: "#1e1b4b",
        buildingOpacity: 0.24,
        mistColorA: "rgba(147, 51, 234, 0.12)",
        mistColorB: "rgba(180, 83, 9, 0.18)",
        mistOpacity: 0.9,
        breezeOpacity: 0,
        moteColor: "rgba(107, 33, 168, 0.34)",
        moteCount: 34,
        label: "Severe Smog Stagnation",
        dotClass: "bg-purple-600",
      };
    default:
      return {
        imageSrc: aqi > 200 ? "/backdrops/smog-dust.jpg" : "/backdrops/moderate-haze.jpg",
        imageOpacity: 0.85,
        topWash: "linear-gradient(180deg, rgba(255,255,255,0.5) 0%, rgba(250,248,245,0.2) 100%)",
        buildingInk: "#334155",
        buildingOpacity: 0.18,
        mistColorA: "rgba(217, 119, 6, 0.12)",
        mistColorB: "rgba(148, 163, 184, 0.12)",
        mistOpacity: 0.45,
        breezeOpacity: 0.2,
        moteColor: "rgba(120, 113, 108, 0.22)",
        moteCount: 10,
        label: "Live Urban Atmosphere",
        dotClass: "bg-slate-400",
      };
  }
}

export default function CityAtmosphere({ cityName, stateName, aqi = 0, category, windSpeed = 8 }: CityAtmosphereProps) {
  const theme = getAtmosphereTheme(category, aqi);
  const landmark = resolveCityLandmark(cityName, stateName);
  const biomeStyle = BIOME_PALETTE[landmark.biome];
  const isPollutedAir = category === "Poor" || category === "Very Poor" || category === "Severe" || aqi > 200;
  const monumentStroke = isPollutedAir ? theme.buildingInk : biomeStyle.ink;
  const windSeconds = `${Math.max(3.5, Math.min(11, 18 - windSpeed * 0.7)).toFixed(1)}s`;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#faf8f5]"
      aria-hidden="true"
      style={{ willChange: "transform", transform: "translateZ(0)" }}
    >
      {/* Painterly Cloud & Dust Photography Texture (with slow organic sky drift) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={theme.imageSrc}
        alt=""
        className="animate-sky-pan absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 select-none"
        style={{ opacity: theme.imageOpacity, willChange: "transform" }}
        decoding="async"
        fetchPriority="high"
      />

      {/* Soft Top Daylight Readability Gradient */}
      <div className="absolute inset-0 transition-all duration-700" style={{ background: theme.topWash }} />

      {/* Subtle Regional Biome Horizon Tint (Alpine, Coastal, Desert, Lush Northeast, Deccan, Riverine) */}
      {!isPollutedAir && (
        <div className="absolute inset-0 transition-all duration-700" style={{ background: biomeStyle.wash }} />
      )}

      {/* Monumental Architectural City / State Building Illustration spanning hero & frosted cards */}
      <div
        className="absolute inset-x-0 top-0 flex justify-center transition-opacity duration-700"
        style={{
          maskImage: "linear-gradient(180deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,1) 16%, rgba(0,0,0,0.9) 82%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(180deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,1) 16%, rgba(0,0,0,0.9) 82%, transparent 100%)",
        }}
      >
        <div
          className="w-[min(96vw,740px)] h-[min(92vh,700px)] transition-all duration-700"
          style={{ opacity: theme.buildingOpacity }}
        >
          <MonumentBackdrop city={cityName} stateName={stateName} stroke={monumentStroke} strokeWidth={1.35} />
        </div>
      </div>

      {/* Subtle Secondary Side-Margin Horizon Silhouette on Ultra-Wide Screens */}
      <div
        className="hidden 2xl:flex items-end justify-between absolute inset-x-0 bottom-8 px-10 transition-opacity duration-700"
        style={{ opacity: theme.buildingOpacity * 0.55 }}
      >
        <div className="w-72 h-56">
          <MonumentBackdrop city={cityName} stateName={stateName} stroke={monumentStroke} strokeWidth={1.15} />
        </div>
        <div className="w-72 h-56 scale-x-[-1]">
          <MonumentBackdrop city={cityName} stateName={stateName} stroke={monumentStroke} strokeWidth={1.15} />
        </div>
      </div>

      {/* Animated Atmospheric Mist Veils sweeping smoothly across cloud banks */}
      <div className="absolute inset-0 transition-opacity duration-700" style={{ opacity: theme.mistOpacity }}>
        <div
          className="animate-smog-a absolute -left-24 bottom-0 w-[620px] h-[360px] rounded-full blur-2xl"
          style={{ background: `radial-gradient(circle, ${theme.mistColorA}, transparent 70%)`, willChange: "transform" }}
        />
        <div
          className="animate-smog-b absolute -right-24 bottom-8 w-[640px] h-[380px] rounded-full blur-2xl"
          style={{ background: `radial-gradient(circle, ${theme.mistColorB}, transparent 70%)`, willChange: "transform" }}
        />
      </div>

      {/* Flowing Wind Streamlines during Good/Satisfactory clean air */}
      {theme.breezeOpacity > 0 && (
        <svg
          viewBox="0 0 1440 520"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-x-0 top-14 w-full h-[520px] transition-opacity duration-700"
          style={{ opacity: theme.breezeOpacity, ["--wind-dur" as string]: windSeconds }}
        >
          <path
            className="animate-breeze"
            d="M -120,120 C 260,85 480,165 860,115 C 1110,82 1280,145 1560,110"
            fill="none"
            stroke="#0284c7"
            strokeOpacity="0.28"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            className="animate-breeze"
            style={{ animationDelay: "-2.3s" }}
            d="M -120,235 C 320,275 560,190 920,245 C 1150,278 1300,210 1560,235"
            fill="none"
            stroke="#0d9488"
            strokeOpacity="0.24"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      )}

      {/* Drifting Dust / PM2.5 Motes in haze and smog conditions */}
      {theme.moteCount > 0 && (
        <div className="absolute inset-0">
          {MOTES.slice(0, theme.moteCount).map((m, i) => (
            <span
              key={i}
              className="animate-mote absolute rounded-full"
              style={{
                left: `${m.left}%`,
                top: `${m.top}%`,
                width: `${m.size}px`,
                height: `${m.size}px`,
                backgroundColor: theme.moteColor,
                animationDelay: `-${m.delay}s`,
                animationDuration: `${m.duration}s`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
