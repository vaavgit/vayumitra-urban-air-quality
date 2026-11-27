/**
 * Deterministic Impact, Purifier CADR, Transit Comparison, and Inversion Risk Engine
 * Grounded in India GHG Protocol emission factors and ASHRAE residential ventilation math.
 */

import type { PersonaConfig, ImpactMetrics } from "./types";

/** India GHG Protocol emission factors (kg CO₂e per km) */
const EMISSION_FACTORS: Record<string, number> = {
  car: 0.192,
  two_wheeler: 0.08,
  metro: 0.019,
  bus: 0.089,
  walk: 0,
  cycle: 0,
  ev_two_wheeler: 0.012,
  ev_car: 0.045,
  auto_cng: 0.07,
  cab: 0.192,
  none: 0,
};

/** PM2.5 inhalation exposure multiplier by mode relative to ambient baseline (1.0) */
const PM25_INHALATION_RELATIVE: Record<string, number> = {
  car: 0.6,
  two_wheeler: 1.4,
  metro: 0.3,
  bus: 1.1,
  walk: 1.0,
  cycle: 0.9,
  ev_two_wheeler: 0.9,
  ev_car: 0.5,
  auto_cng: 1.1,
  cab: 0.6,
  none: 0.25,
};

const MODE_ALTERNATIVES: Record<string, string> = {
  car: "metro",
  two_wheeler: "metro",
  bus: "metro",
  walk: "walk",
  cycle: "cycle",
  metro: "metro",
  ev_two_wheeler: "ev_two_wheeler",
  ev_car: "ev_car",
  auto_cng: "metro",
  cab: "metro",
  none: "none",
};

const MODE_LABELS: Record<string, string> = {
  car: "Private Car (Petrol)",
  two_wheeler: "Two-Wheeler (Petrol)",
  metro: "Metro / Suburban Rail",
  bus: "City Bus",
  walk: "Walking",
  cycle: "Cycling",
  ev_two_wheeler: "Electric Two-Wheeler",
  ev_car: "Electric Car",
  auto_cng: "Auto-Rickshaw (CNG)",
  cab: "Ride-Hailing Cab",
  none: "Stay-at-Home / Indoor Routine",
};

const MODE_AVG_SPEED_KMH: Record<string, number> = {
  metro: 34,
  car: 22,
  ev_car: 22,
  two_wheeler: 26,
  bus: 18,
  auto_cng: 20,
  cycle: 14,
  walk: 4.5,
};

export interface TransitModeComparison {
  mode: string;
  label: string;
  durationMins: number;
  dailyCo2eKg: number;
  dailyPm25DoseUg: number;
  riskLevel: "Low" | "Moderate" | "High";
  isRecommended: boolean;
}

export interface PurifierPerformance {
  targetCadrCfm: number;
  achievedAch: number;
  clearanceMins80Pct: number;
  cadrDeficitCfm: number;
  isOptimal: boolean;
}

export interface InversionRiskAssessment {
  level: "Severe" | "Moderate" | "Low";
  headline: string;
  detail: string;
}

/** CADR (Clean Air Delivery Rate) sizing using ASHRAE 5 ACH formula (9ft Indian ceiling) */
export function calcCADR(roomAreaSqft: number): number {
  const safeArea = Math.max(50, roomAreaSqft);
  const ceilingHeightFt = 9;
  const ach = 5;
  return Math.round((safeArea * ceilingHeightFt * ach) / 60);
}

/**
 * Evaluates achieved air changes per hour (ACH), 80% PM2.5 clearance time, and CADR
 * shortfall for a room area (`sq ft`) and purifier rating (`CFM`).
 */
export function calcPurifierPerformance(roomAreaSqft: number, purifierCadrCfm: number): PurifierPerformance {
  const safeArea = Math.max(50, roomAreaSqft);
  const safeCadr = Math.max(0, purifierCadrCfm);
  const targetCadrCfm = calcCADR(safeArea);
  const roomVolumeCuFt = safeArea * 9;
  const achievedAch = Math.round(((safeCadr * 60) / roomVolumeCuFt) * 10) / 10;
  // First-order exponential decay C(t) = C0 * e^(-ACH * t_hours): 80% clearance => t = ln(5) / ACH
  const clearanceMins80Pct =
    achievedAch > 0 ? Math.min(240, Math.round((Math.log(5) / achievedAch) * 60)) : 240;
  const cadrDeficitCfm = Math.max(0, targetCadrCfm - safeCadr);
  return {
    targetCadrCfm,
    achievedAch,
    clearanceMins80Pct,
    cadrDeficitCfm,
    isOptimal: cadrDeficitCfm === 0,
  };
}

/**
 * Assesses surface thermal inversion / smog stagnation risk from live wind speed,
 * relative humidity, and PM2.5 concentration.
 */
export function assessInversionRisk(params: {
  windSpeedKmh: number;
  humidityPct: number;
  pm25: number;
}): InversionRiskAssessment {
  const { windSpeedKmh, humidityPct, pm25 } = params;
  if (windSpeedKmh < 6 && pm25 > 60) {
    return {
      level: "Severe",
      headline: "High Smog Trap Risk",
      detail: `Stagnant winds (${windSpeedKmh.toFixed(1)} km/h)${humidityPct >= 70 ? ` & high humidity (${humidityPct}%)` : ""} prevent vertical pollutant dispersion.`,
    };
  }
  if (windSpeedKmh < 11 && (pm25 > 45 || humidityPct >= 75)) {
    return {
      level: "Moderate",
      headline: "Moderate Mixing Layer",
      detail: `Light winds (${windSpeedKmh.toFixed(1)} km/h) yield slow boundary-layer clearing until solar warming peaks.`,
    };
  }
  return {
    level: "Low",
    headline: "Active Atmospheric Dispersion",
    detail: `Steady airflow (${windSpeedKmh.toFixed(1)} km/h) actively dilutes ground-level particulates.`,
  };
}

/** Trees equivalent for CO₂ sequestration (~21.77 kg CO₂/year for Indian mature tree) */
export function co2ToTreeEquivalent(co2KgPerDay: number): number {
  const kgPerYear = 21.77;
  return Math.round(((co2KgPerDay * 365) / kgPerYear) * 10) / 10;
}

/** Resolves the effective daily travel mode based on persona defaults and overrides. */
export function getEffectiveMode(config: PersonaConfig): string {
  if (config.commuteMode) return config.commuteMode;
  if (config.type === "senior") return "none";
  if (config.type === "community") return "car";
  return "car";
}

/**
 * Computes multi-modal round-trip comparison metrics (duration, CO₂e kg/day, and inhaled
 * PM2.5 dose µg/day) across 8 urban Indian commute modes for a given distance and ambient PM2.5.
 */
export function calculateTransitComparison(
  oneWayDistanceKm: number,
  pm25: number
): TransitModeComparison[] {
  const safeDist = Math.max(1, oneWayDistanceKm);
  const safePm25 = Math.max(0, pm25);
  const roundTripKm = safeDist * 2;
  const modes = ["metro", "ev_car", "car", "auto_cng", "bus", "two_wheeler", "cycle", "walk"];

  return modes.map((mode) => {
    const speed = MODE_AVG_SPEED_KMH[mode] ?? 20;
    const durationMins = Math.max(5, Math.round((safeDist / speed) * 60));
    const ef = EMISSION_FACTORS[mode] ?? 0.1;
    const dailyCo2eKg = Math.round(ef * roundTripKm * 100) / 100;
    const rel = PM25_INHALATION_RELATIVE[mode] ?? 1.0;
    const activeExertionMultiplier = mode === "walk" || mode === "cycle" ? 2.1 : 1.0;
    const ventilationM3 = Math.max(0.8, roundTripKm * 0.12 * activeExertionMultiplier);
    const dailyPm25DoseUg = Math.round(safePm25 * ventilationM3 * rel);

    let riskLevel: "Low" | "Moderate" | "High" = "Low";
    if (dailyPm25DoseUg > 150 || ((mode === "two_wheeler" || mode === "walk" || mode === "cycle") && safePm25 > 90)) {
      riskLevel = "High";
    } else if (dailyPm25DoseUg > 65 || safePm25 > 60) {
      riskLevel = "Moderate";
    }

    return {
      mode,
      label: MODE_LABELS[mode] || mode,
      durationMins,
      dailyCo2eKg,
      dailyPm25DoseUg,
      riskLevel,
      isRecommended: mode === "metro",
    };
  });
}

/**
 * Computes India GHG Protocol CO₂e savings, inhaled PM2.5 reduction, tree equivalents,
 * and room-level ASHRAE 5 ACH purifier CADR targets for the selected household persona.
 */
export function calculateImpact(config: PersonaConfig, pm25: number): ImpactMetrics {
  const mode = getEffectiveMode(config);
  const distKm = mode === "none" ? 0 : (config.commuteDistanceKm ?? 10);
  const roomSqft = config.homeSizeSqft ? config.homeSizeSqft / (config.roomCount || 3) : 150;
  const cadrRequiredCfm = calcCADR(roomSqft);

  if (config.type === "community" && !config.commuteMode) {
    const residentsShifted = 25;
    const avgCommuteKm = 10;
    const co2eAvoidedKgPerDay =
      Math.round((EMISSION_FACTORS.car - EMISSION_FACTORS.metro) * avgCommuteKm * 2 * residentsShifted * 100) / 100;
    const pm25SavedUgPerDay = Math.round(Math.max(0, pm25) * 15 * 0.35);
    return {
      co2eAvoidedKgPerDay,
      pm25ExposureReductionPercent: 35,
      pm25SavedUgPerDay,
      cadrRequiredCfm,
      treeEquivalent: co2ToTreeEquivalent(co2eAvoidedKgPerDay),
      recommendedMode: "RWA Carpool, Metro Shuttle & Zero Waste-Burning Drive",
    };
  }

  if (mode === "none") {
    const pm25ExposureReductionPercent = 65;
    const pm25SavedUgPerDay = Math.round(Math.max(0, pm25) * 14 * (pm25ExposureReductionPercent / 100));
    const co2eAvoidedKgPerDay = 1.2;
    return {
      co2eAvoidedKgPerDay,
      pm25ExposureReductionPercent,
      pm25SavedUgPerDay,
      cadrRequiredCfm,
      treeEquivalent: co2ToTreeEquivalent(co2eAvoidedKgPerDay),
      recommendedMode: "Clean-Window Indoor Shielding + N95 for Essential Errands",
    };
  }

  const currentEF = EMISSION_FACTORS[mode] ?? 0.192;
  const altMode = MODE_ALTERNATIVES[mode] || "metro";
  const altEF = EMISSION_FACTORS[altMode] ?? 0.019;

  const co2eAvoidedKgPerDay = Math.max(
    0,
    Math.round((currentEF - altEF) * distKm * 2 * 100) / 100
  );

  const currentPM25Relative = PM25_INHALATION_RELATIVE[mode] ?? 1.0;
  const altPM25Relative = PM25_INHALATION_RELATIVE[altMode] ?? 0.3;
  const pm25ExposureReductionPercent = Math.round(
    Math.max(0, ((currentPM25Relative - altPM25Relative) / currentPM25Relative) * 100)
  );

  const dailyVentilationM3 = Math.max(1, distKm * 2 * 0.12);
  const pm25SavedUgPerDay = Math.round(
    Math.max(0, pm25) * dailyVentilationM3 * Math.max(0, currentPM25Relative - altPM25Relative)
  );

  return {
    co2eAvoidedKgPerDay,
    pm25ExposureReductionPercent,
    pm25SavedUgPerDay,
    cadrRequiredCfm,
    treeEquivalent: co2ToTreeEquivalent(co2eAvoidedKgPerDay),
    recommendedMode: MODE_LABELS[altMode] || altMode,
  };
}

/** Returns human-readable label for a travel mode identifier. */
export function getModeLabel(mode: string): string {
  return MODE_LABELS[mode] || mode;
}

/** Returns the recommended low-emission alternative mode for a given commute mode. */
export function getModeAlternative(mode: string): string {
  return MODE_ALTERNATIVES[mode] || "metro";
}

export { EMISSION_FACTORS, MODE_LABELS, MODE_ALTERNATIVES };
