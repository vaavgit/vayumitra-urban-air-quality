/**
 * Deterministic Plan Generator
 * Used when GEMINI_API_KEY is absent or AI JSON fails schema validation.
 */

import type { AIPlan, CPCBIndex, DiurnalWindow, ImpactMetrics, PersonaConfig } from "./types";
import { getModeLabel, getModeAlternative, getEffectiveMode } from "./impactCalculator";

const INDOOR_PLANTS = [
  "Spider Plant (Chlorophytum comosum) – removes CO, formaldehyde",
  "Peace Lily (Spathiphyllum) – absorbs benzene, acetone",
  "Snake Plant (Sansevieria) – produces O₂ at night",
];

function getCommuteAlternative(params: {
  persona: PersonaConfig;
  impact: ImpactMetrics;
  aqi: number;
  cityName: string;
}): AIPlan["commuteAlternative"] {
  const { persona, impact, aqi, cityName } = params;
  const mode = getEffectiveMode(persona);
  const distKm = persona.commuteDistanceKm ?? 10;

  if (persona.type === "community" && !persona.commuteMode) {
    return {
      current: "Unplanned Colony / Society Traffic & Biomass Burning",
      recommended: impact.recommendedMode,
      co2eSavedKgPerDay: impact.co2eAvoidedKgPerDay,
      pm25ReductionPercent: impact.pm25ExposureReductionPercent,
      treeEquivalent: impact.treeEquivalent,
      justification: `In ${cityName} (AQI ${aqi}), coordinating 25 households into carpools/metro shuttles plus halting leaf/guard-fire burning avoids ${impact.co2eAvoidedKgPerDay} kg CO₂e/day (~${impact.treeEquivalent} trees/yr) and cuts local PM2.5 hotspots by ~${impact.pm25ExposureReductionPercent}%.`,
    };
  }

  if (mode === "none") {
    return {
      current: "Unscheduled Outdoor Errands During Smog Peaks",
      recommended: impact.recommendedMode,
      co2eSavedKgPerDay: impact.co2eAvoidedKgPerDay,
      pm25ReductionPercent: impact.pm25ExposureReductionPercent,
      treeEquivalent: impact.treeEquivalent,
      justification: `Staying indoors with sealed windows during ${cityName}'s AQI ${aqi} peaks and wearing a fit-tested N95 for essential trips reduces daily inhaled PM2.5 by ~${impact.pm25ExposureReductionPercent}% (~${impact.pm25SavedUgPerDay} µg/day avoided), while batching doorstep errands saves ${impact.co2eAvoidedKgPerDay} kg CO₂e/day.`,
    };
  }

  if (mode === "metro" || mode === "walk" || mode === "cycle") {
    const modeName = getModeLabel(mode);
    const highPollutionNote =
      (mode === "walk" || mode === "cycle") && aqi > 150
        ? ` Because ${cityName} AQI is ${aqi}, wear an N95 mask or shift active travel to Metro today to avoid elevated lung deposition.`
        : " Maintain this low-emission habit and travel via shaded low-traffic streets.";
    return {
      current: modeName,
      recommended: aqi > 200 && (mode === "walk" || mode === "cycle") ? "Metro / Rail + N95 Mask" : `${modeName} (Optimal)`,
      co2eSavedKgPerDay: impact.co2eAvoidedKgPerDay,
      pm25ReductionPercent: impact.pm25ExposureReductionPercent,
      treeEquivalent: impact.treeEquivalent,
      justification: `${modeName} already keeps tailpipe emissions near zero.${highPollutionNote}`,
    };
  }

  const altLabel = getModeLabel(getModeAlternative(mode));
  return {
    current: getModeLabel(mode),
    recommended: altLabel,
    co2eSavedKgPerDay: impact.co2eAvoidedKgPerDay,
    pm25ReductionPercent: impact.pm25ExposureReductionPercent,
    treeEquivalent: impact.treeEquivalent,
    justification: `Switching from ${getModeLabel(mode)} to ${altLabel} for ${distKm} km (round-trip ${distKm * 2} km) in ${cityName} saves ${impact.co2eAvoidedKgPerDay} kg CO₂e/day (${impact.treeEquivalent} trees/year equivalent) and cuts inhaled PM2.5 by ${impact.pm25ExposureReductionPercent}% (~${impact.pm25SavedUgPerDay} µg/day) compared to open roadside exhaust.`,
  };
}

/**
 * Generates a complete deterministic 3-pillar daily plan (morning/afternoon/evening routines,
 * prioritized IAQ hacks, and commute mitigation) when Gemini API is unavailable or disabled.
 */
export function buildDeterministicPlan(params: {
  naqi: CPCBIndex;
  windows: DiurnalWindow[];
  impact: ImpactMetrics;
  persona: PersonaConfig;
  cityName: string;
}): AIPlan {
  const { naqi, windows, impact, persona, cityName } = params;
  const aqi = naqi.aqi;
  const cat = naqi.category;
  const isBad = aqi > 200;
  const isVeryBad = aqi > 300;
  const isSensitive = persona.hasAsthmaticMember || persona.hasSeniorMember || persona.hasYoungChildren;

  const bestWindow = windows[0];
  const bestTimeLabel = bestWindow ? `${bestWindow.startIST}–${bestWindow.endIST}` : "1:00 pm–3:00 pm";

  const morningRecommended = isVeryBad
    ? [
        "Stay indoors with windows sealed and filtration running",
        "Switch to indoor pranayama/stretching instead of outdoor walks",
        persona.hasAsthmaticMember ? "Keep reliever inhaler and peak-flow meter accessible" : "Check indoor humidity (keep 40–60%)",
      ]
    : isBad
      ? [
          "Delay outdoor commute or walk until the cleaner afternoon window",
          "Wear a well-fitted N95/N99 mask outdoors (no cloth masks)",
          persona.hasYoungChildren ? "Move school drop-off waiting indoors; cancel morning ground assembly" : "Prefer indoor mobility workouts",
        ]
      : [
          "Morning walk is acceptable; prefer parks away from arterial roads",
          `Open windows for 20 min cross-ventilation during clean window (${bestTimeLabel})`,
          persona.hasYoungChildren ? "Ensure hydration before school commute" : "Light outdoor cardio is safe",
        ];

  const morningAvoid = isVeryBad
    ? [
        "All outdoor jogging or brisk walking",
        "Opening balcony doors before midday dispersion",
        "Drying damp laundry outside",
      ]
    : isBad
      ? [
          "Outdoor running near traffic intersections",
          persona.hasYoungChildren || persona.type === "family"
            ? "Children's outdoor PT/sports before 11 AM"
            : persona.hasAsthmaticMember || persona.hasSeniorMember
              ? "Cold early-morning exposure without N95 protection"
              : "Long waits at dusty roadside intersections",
          "Idling car/scooter engines during cold start",
        ]
      : isSensitive
        ? ["Prolonged heavy exertion beside busy roads", "Skipping mask near construction dust"]
        : ["Walking right along idling bus/auto corridors"];

  const purifierAdvice = persona.hasAirPurifier
    ? `Run your existing air purifier continuously at auto/high; verify CADR ≥ ${impact.cadrRequiredCfm} CFM for your room size and inspect pre-filter dust weekly.`
    : `For your room size, target an air purifier with CADR ≥ ${impact.cadrRequiredCfm} CFM (HEPA H13 + activated carbon) and run continuously whenever AQI exceeds 150.`;

  return {
    morningRoutine: {
      timeRange: "6:00 AM – 10:00 AM",
      recommended: morningRecommended,
      avoid: morningAvoid,
      timing: `Next lowest-PM2.5 window: ${bestTimeLabel} (PM2.5: ${bestWindow?.avgPM25 ?? "–"} µg/m³)`,
      co2eImpact: `Alternative saves ${impact.co2eAvoidedKgPerDay} kg CO₂e/day`,
      pm25Impact: `Reduces daily inhaled PM2.5 by ~${impact.pm25SavedUgPerDay} µg (${impact.pm25ExposureReductionPercent}%)`,
    },
    afternoonRoutine: {
      timeRange: "12:00 PM – 4:00 PM",
      recommended: isVeryBad
        ? [
            "Stay indoors with filtration active; ventilate max 10 min only if PM2.5 drops",
            "Use saline nasal rinse after essential outdoor exposure",
            "Eat antioxidant-rich meals (amla, turmeric, citrus)",
          ]
        : [
            `Schedule essential outdoor errands/play inside ${bestTimeLabel}`,
            "Brief cross-ventilation flush (15–20 min) when outdoor PM2.5 dips",
            persona.type === "community" ? "Coordinate RWA anti-dust water sprinkling on internal roads" : "Keep hydrated to support mucosal clearance",
          ],
      avoid: [
        "Ventilating rooms if nearby construction dust is active",
        "Mid-afternoon dust peaks near unpaved roads",
        isSensitive ? "Unmasked outdoor exercise" : "Unnecessary short solo car trips",
      ],
      timing: `Solar warming peaks afternoon boundary-layer dispersion around ${bestTimeLabel}`,
      co2eImpact: "Batch multiple daytime errands into one trip to cut cold-start emissions",
      pm25Impact: "Timed 20-min cross-ventilation avoids trapping indoor CO₂ without high smog intake",
    },
    eveningRoutine: {
      timeRange: "5:00 PM – 10:00 PM",
      recommended: isBad
        ? [
            "Keep exterior doors/windows shut before evening boundary-layer inversion (5 PM)",
            "Switch kitchen chimney/exhaust ON before lighting stove",
            "Wet-mop floors instead of dry brooming to trap settled PM2.5",
          ]
        : [
            "Evening stroll acceptable away from rush-hour traffic corridors",
            "Use kitchen exhaust during cooking to vent NO₂ & cooking aerosol",
            persona.type === "community" ? "Verify zero garbage/leaf burning with security guards" : "Prepare N95 masks near exit for morning",
          ],
      avoid: isVeryBad
        ? ["Evening outdoor walks", "Opening windows after 5 PM", "Burning agarbatti, dhoop, or candles indoors"]
        : ["Burning garden waste or winter bonfires", "Vehicle idling inside society basement/gate", "Dry sweeping indoors"],
      timing: windows[1]
        ? `Secondary cleaner window: ${windows[1].startIST}–${windows[1].endIST}`
        : "Close home perimeter before evening smog buildup (~5:30 PM)",
      co2eImpact: "Avoid idling at traffic signals >15s; saves fuel & urban NO₂ spikes",
      pm25Impact: "Eliminating indoor incense/smoke avoids 200+ µg/m³ indoor spikes",
    },
    iaqHacks: [
      {
        title: "Timed Cross-Ventilation Flush",
        description: `Open opposite windows strictly during ${bestTimeLabel} for 15–20 minutes, then seal gaps. Flushes stale indoor CO₂ when outdoor PM2.5 is lowest.`,
        costTier: "Free",
        impact: "High",
        priority: 1,
      },
      {
        title: "Kitchen Exhaust & Lid Discipline",
        description: "Turn on chimney/exhaust 2 minutes before tadka/frying and cover pans. Unvented Indian frying spikes indoor PM2.5 above 500 µg/m³.",
        costTier: "Free",
        impact: "High",
        priority: 2,
      },
      {
        title: "Daily Wet Mopping (No Dry Brooming)",
        description: "Dry jhadu re-suspends ultra-fine particles back into breathing height. Wet mop high-traffic floors daily during winter smog.",
        costTier: "Free",
        impact: "Medium",
        priority: 3,
      },
      {
        title: "DIY Box-Fan HEPA Scrubber",
        description: "Seal a MERV-13 or replacement HEPA filter (20-inch x 20-inch) onto a box fan using masking tape. Delivers rapid bedroom filtration for ~₹700.",
        costTier: "DIY",
        impact: "High",
        priority: 4,
      },
      {
        title: "Seal Window & Door Draft Gaps",
        description: "Apply ₹150 foam/EPDM weatherstripping along bedroom door sweeps and sliding window channels to cut PM2.5 infiltration by 25–40%.",
        costTier: "DIY",
        impact: "Medium",
        priority: 5,
      },
      {
        title: "CADR-Matched HEPA Filtration",
        description: purifierAdvice,
        costTier: "Appliance",
        impact: "High",
        priority: 6,
      },
      {
        title: "Supplemental Indoor Foliage",
        description: `Add ${INDOOR_PLANTS.slice(0, 2).join("; ")} for VOC buffering (~3 plants per 100 sq ft), alongside mechanical filtration for PM2.5.`,
        costTier: "Free",
        impact: "Low",
        priority: 7,
      },
    ],
    commuteAlternative: getCommuteAlternative({ persona, impact, aqi, cityName }),
    summary: `${cityName} CPCB AQI is ${naqi.aqi} (${cat}), led by ${naqi.dominantPollutant}. ${naqi.healthMessage} Best clean-air window: ${bestTimeLabel}.`,
    confidence: "deterministic",
  };
}
