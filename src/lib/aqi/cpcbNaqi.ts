/**
 * CPCB National Air Quality Index (NAQI) Calculator
 * Based on official CPCB breakpoint tables for Indian AQI
 * Ref: CPCB AQI Technical Document
 */

import type { CPCBCategory, CPCBIndex } from "./types";

interface Breakpoint {
  bpLo: number;
  bpHi: number;
  aqiLo: number;
  aqiHi: number;
}

// Official CPCB Breakpoints (24h average concentrations)
const PM25_BREAKPOINTS: Breakpoint[] = [
  { bpLo: 0, bpHi: 30, aqiLo: 0, aqiHi: 50 },
  { bpLo: 30, bpHi: 60, aqiLo: 51, aqiHi: 100 },
  { bpLo: 60, bpHi: 90, aqiLo: 101, aqiHi: 200 },
  { bpLo: 90, bpHi: 120, aqiLo: 201, aqiHi: 300 },
  { bpLo: 120, bpHi: 250, aqiLo: 301, aqiHi: 400 },
  { bpLo: 250, bpHi: 500, aqiLo: 401, aqiHi: 500 },
];

const PM10_BREAKPOINTS: Breakpoint[] = [
  { bpLo: 0, bpHi: 50, aqiLo: 0, aqiHi: 50 },
  { bpLo: 50, bpHi: 100, aqiLo: 51, aqiHi: 100 },
  { bpLo: 100, bpHi: 250, aqiLo: 101, aqiHi: 200 },
  { bpLo: 250, bpHi: 350, aqiLo: 201, aqiHi: 300 },
  { bpLo: 350, bpHi: 430, aqiLo: 301, aqiHi: 400 },
  { bpLo: 430, bpHi: 600, aqiLo: 401, aqiHi: 500 },
];

const NO2_BREAKPOINTS: Breakpoint[] = [
  { bpLo: 0, bpHi: 40, aqiLo: 0, aqiHi: 50 },
  { bpLo: 40, bpHi: 80, aqiLo: 51, aqiHi: 100 },
  { bpLo: 80, bpHi: 180, aqiLo: 101, aqiHi: 200 },
  { bpLo: 180, bpHi: 280, aqiLo: 201, aqiHi: 300 },
  { bpLo: 280, bpHi: 400, aqiLo: 301, aqiHi: 400 },
  { bpLo: 400, bpHi: 800, aqiLo: 401, aqiHi: 500 },
];

const SO2_BREAKPOINTS: Breakpoint[] = [
  { bpLo: 0, bpHi: 40, aqiLo: 0, aqiHi: 50 },
  { bpLo: 40, bpHi: 80, aqiLo: 51, aqiHi: 100 },
  { bpLo: 80, bpHi: 380, aqiLo: 101, aqiHi: 200 },
  { bpLo: 380, bpHi: 800, aqiLo: 201, aqiHi: 300 },
  { bpLo: 800, bpHi: 1600, aqiLo: 301, aqiHi: 400 },
  { bpLo: 1600, bpHi: 2100, aqiLo: 401, aqiHi: 500 },
];

const O3_BREAKPOINTS: Breakpoint[] = [
  { bpLo: 0, bpHi: 50, aqiLo: 0, aqiHi: 50 },
  { bpLo: 50, bpHi: 100, aqiLo: 51, aqiHi: 100 },
  { bpLo: 100, bpHi: 168, aqiLo: 101, aqiHi: 200 },
  { bpLo: 168, bpHi: 208, aqiLo: 201, aqiHi: 300 },
  { bpLo: 208, bpHi: 748, aqiLo: 301, aqiHi: 400 },
  { bpLo: 748, bpHi: 1200, aqiLo: 401, aqiHi: 500 },
];

const CO_BREAKPOINTS: Breakpoint[] = [
  { bpLo: 0, bpHi: 1, aqiLo: 0, aqiHi: 50 },
  { bpLo: 1, bpHi: 2, aqiLo: 51, aqiHi: 100 },
  { bpLo: 2, bpHi: 10, aqiLo: 101, aqiHi: 200 },
  { bpLo: 10, bpHi: 17, aqiLo: 201, aqiHi: 300 },
  { bpLo: 17, bpHi: 34, aqiLo: 301, aqiHi: 400 },
  { bpLo: 34, bpHi: 50, aqiLo: 401, aqiHi: 500 },
];

function calcSubIndex(concentration: number, breakpoints: Breakpoint[]): number {
  if (concentration < 0) return 0;
  for (const bp of breakpoints) {
    if (concentration >= bp.bpLo && concentration <= bp.bpHi) {
      return Math.round(
        ((bp.aqiHi - bp.aqiLo) / (bp.bpHi - bp.bpLo)) *
          (concentration - bp.bpLo) +
          bp.aqiLo
      );
    }
  }
  return 500; // beyond max breakpoint
}

function getCategory(aqi: number): CPCBCategory {
  if (aqi <= 50) return "Good";
  if (aqi <= 100) return "Satisfactory";
  if (aqi <= 200) return "Moderate";
  if (aqi <= 300) return "Poor";
  if (aqi <= 400) return "Very Poor";
  return "Severe";
}

function getColor(category: CPCBCategory): string {
  const colors: Record<CPCBCategory, string> = {
    Good: "#00b050",
    Satisfactory: "#92d050",
    Moderate: "#ffff00",
    Poor: "#ff7c00",
    "Very Poor": "#ff0000",
    Severe: "#7030a0",
  };
  return colors[category];
}

function getHealthMessage(category: CPCBCategory, hasAsthma: boolean = false): string {
  const messages: Record<CPCBCategory, string> = {
    Good: "Air quality is satisfactory. Enjoy outdoor activities.",
    Satisfactory: "Air quality is acceptable. Sensitive groups should consider reducing prolonged outdoor exertion.",
    Moderate: hasAsthma
      ? "Unhealthy for sensitive groups. Avoid outdoor activities. Keep inhaler handy."
      : "Sensitive groups may experience health effects. Reduce prolonged outdoor exertion.",
    Poor: hasAsthma
      ? "Avoid all outdoor activities. Wear N95 mask if going out. Use air purifier indoors."
      : "Everyone may experience health effects. Sensitive groups: avoid outdoor activity.",
    "Very Poor": "Health alert: Everyone should avoid outdoor activities. Wear N95 or better mask.",
    Severe: "Emergency conditions. Avoid all outdoor exposure. Seal windows; run air purifier at max.",
  };
  return messages[category];
}

/**
 * Computes CPCB Indian National Air Quality Index (NAQI) from pollutant concentrations.
 * Returns overall AQI (max sub-index), CPCB category, dominant pollutant, and tailored health advisory.
 */
export function calculateCPCBNAQI(params: {
  pm2_5: number;
  pm10: number;
  no2?: number;
  so2?: number;
  o3?: number;
  co?: number; // mg/m³
  hasAsthma?: boolean;
}): CPCBIndex {
  const subIndices: Record<string, number> = {};

  subIndices["PM2.5"] = calcSubIndex(params.pm2_5, PM25_BREAKPOINTS);
  subIndices["PM10"] = calcSubIndex(params.pm10, PM10_BREAKPOINTS);
  if (params.no2 !== undefined) subIndices["NO₂"] = calcSubIndex(params.no2, NO2_BREAKPOINTS);
  if (params.so2 !== undefined) subIndices["SO₂"] = calcSubIndex(params.so2, SO2_BREAKPOINTS);
  if (params.o3 !== undefined) subIndices["O₃"] = calcSubIndex(params.o3, O3_BREAKPOINTS);
  if (params.co !== undefined) subIndices["CO"] = calcSubIndex(params.co, CO_BREAKPOINTS);

  // CPCB AQI = max of sub-indices
  const aqiValue = Math.max(...Object.values(subIndices));
  const dominantPollutant = Object.entries(subIndices).sort((a, b) => b[1] - a[1])[0][0];
  const category = getCategory(aqiValue);

  return {
    aqi: aqiValue,
    category,
    color: getColor(category),
    dominantPollutant,
    subIndices,
    healthMessage: getHealthMessage(category, params.hasAsthma),
  };
}
