/**
 * Deterministic Impact Calculator
 * CO₂e avoided, PM2.5 exposure reduction, daily inhaled PM2.5 avoided, CADR sizing
 * Uses India GHG Protocol emission factors
 */

import type { PersonaConfig, ImpactMetrics } from "./types";

// India GHG Protocol emission factors (kg CO₂e per km)
const EMISSION_FACTORS: Record<string, number> = {
  car: 0.192, // petrol car, India average
  two_wheeler: 0.08,
  metro: 0.019, // Delhi Metro CERC certified
  bus: 0.089,
  walk: 0,
  cycle: 0,
  ev_two_wheeler: 0.012,
  ev_car: 0.045,
  auto_cng: 0.07,
  cab: 0.192,
  none: 0,
};

// PM2.5 inhalation exposure multiplier by mode relative to ambient baseline (1.0)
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
  none: 0.25, // indoor with closed windows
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

/** CADR (Clean Air Delivery Rate) sizing using ASHRAE 5 ACH formula (9ft Indian ceiling) */
export function calcCADR(roomAreaSqft: number): number {
  const ceilingHeightFt = 9;
  const ach = 5;
  return Math.round((roomAreaSqft * ceilingHeightFt * ach) / 60);
}

/** Trees equivalent for CO₂ sequestration (~21.77 kg CO₂/year for Indian mature tree) */
export function co2ToTreeEquivalent(co2KgPerDay: number): number {
  const kgPerYear = 21.77;
  return Math.round(((co2KgPerDay * 365) / kgPerYear) * 10) / 10;
}

export function getEffectiveMode(config: PersonaConfig): string {
  if (config.commuteMode) return config.commuteMode;
  if (config.type === "senior") return "none";
  if (config.type === "community") return "car"; // RWA pooled residents baseline
  return "car";
}

export function calculateImpact(config: PersonaConfig, pm25: number): ImpactMetrics {
  const mode = getEffectiveMode(config);
  const distKm = mode === "none" ? 0 : (config.commuteDistanceKm ?? 10);
  const roomSqft = config.homeSizeSqft ? config.homeSizeSqft / (config.roomCount || 3) : 150;
  const cadrRequiredCfm = calcCADR(roomSqft);

  // RWA Community mode: quantify 25-household neighborhood carpool + zero waste burning
  if (config.type === "community" && !config.commuteMode) {
    const residentsShifted = 25;
    const avgCommuteKm = 10;
    const co2eAvoidedKgPerDay =
      Math.round((EMISSION_FACTORS.car - EMISSION_FACTORS.metro) * avgCommuteKm * 2 * residentsShifted * 100) / 100;
    // Roughly 15 m³ air inhaled/day; clean commute + zero biomass cuts ~35% personal exposure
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

  // Stay-at-home / non-commuter (e.g., Seniors): impact from N95 + window timing + air purifier
  if (mode === "none") {
    const pm25ExposureReductionPercent = 65; // sealed windows + clean-window ventilation + filtration
    const pm25SavedUgPerDay = Math.round(Math.max(0, pm25) * 14 * (pm25ExposureReductionPercent / 100));
    const co2eAvoidedKgPerDay = 1.2; // combining local errands / home delivery routing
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

  // Estimate daily commute air volume (~1.5 m³ per round-trip hour; approx 0.1 m³/km active exposure)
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

export function getModeLabel(mode: string): string {
  return MODE_LABELS[mode] || mode;
}

export function getModeAlternative(mode: string): string {
  return MODE_ALTERNATIVES[mode] || "metro";
}

export { EMISSION_FACTORS, MODE_LABELS, MODE_ALTERNATIVES };
