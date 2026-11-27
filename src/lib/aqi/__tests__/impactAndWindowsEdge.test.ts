import { describe, it, expect } from "vitest";
import {
  calcPurifierPerformance,
  assessInversionRisk,
  calculateTransitComparison,
  getEffectiveMode,
} from "@/lib/aqi/impactCalculator";
import { findDiurnalWindows } from "@/lib/aqi/diurnalWindow";
import type { HourlyAQ } from "@/lib/aqi/types";

describe("Extended Impact, CADR, Transit & Inversion Engines", () => {
  it("computes optimal vs deficit purifier ACH and 80% clearance times", () => {
    const optimal = calcPurifierPerformance(160, 150);
    expect(optimal.targetCadrCfm).toBe(120);
    expect(optimal.isOptimal).toBe(true);
    expect(optimal.cadrDeficitCfm).toBe(0);
    expect(optimal.achievedAch).toBeGreaterThanOrEqual(5);
    expect(optimal.clearanceMins80Pct).toBeLessThan(30);

    const underpowered = calcPurifierPerformance(400, 100);
    expect(underpowered.isOptimal).toBe(false);
    expect(underpowered.cadrDeficitCfm).toBe(200);

    const zeroCadr = calcPurifierPerformance(200, 0);
    expect(zeroCadr.achievedAch).toBe(0);
    expect(zeroCadr.clearanceMins80Pct).toBe(240);
  });

  it("assesses thermal inversion risk across stagnant, moderate, and windy conditions", () => {
    expect(assessInversionRisk({ windSpeedKmh: 3.5, humidityPct: 82, pm25: 145 }).level).toBe("Severe");
    expect(assessInversionRisk({ windSpeedKmh: 8.5, humidityPct: 60, pm25: 55 }).level).toBe("Moderate");
    expect(assessInversionRisk({ windSpeedKmh: 16, humidityPct: 45, pm25: 25 }).level).toBe("Low");
  });

  it("computes multi-modal transit comparison across 8 urban Indian transport options", () => {
    const rows = calculateTransitComparison(12, 130);
    expect(rows).toHaveLength(8);
    const metro = rows.find((r) => r.mode === "metro");
    const car = rows.find((r) => r.mode === "car");
    const walk = rows.find((r) => r.mode === "walk");
    expect(metro?.isRecommended).toBe(true);
    expect(car?.dailyCo2eKg).toBeGreaterThan(metro!.dailyCo2eKg);
    expect(walk?.riskLevel).toBe("High");

    const cleanRows = calculateTransitComparison(5, 18);
    expect(cleanRows.find((r) => r.mode === "metro")?.riskLevel).toBe("Low");
  });

  it("resolves fallback travel mode for family without explicit commuteMode", () => {
    expect(getEffectiveMode({ type: "family" })).toBe("car");
  });

  it("handles diurnal window timestamps without T separator and future date labels", () => {
    const now = new Date("2026-11-27T06:00:00Z");
    const hourly: HourlyAQ = {
      time: ["2026-11-29 10:00Z", "2026-11-29 11:00Z", "invalid-date", "2026-11-29T13:00"],
      pm2_5: [25, 25, Number.NaN, 15],
      pm10: [50, 50, 50, 40],
      us_aqi: [60, 60, 60, 40],
      nitrogen_dioxide: [20, 20, 20, 15],
      ozone: [30, 30, 30, 25],
    };
    const windows = findDiurnalWindows(hourly, 2, now);
    expect(windows).toHaveLength(1);
    expect(windows[0].dayLabel).toBe("2026-11-29");
    expect(windows[0].startIST).toBe("10:00 am");
  });
});
