import { describe, it, expect } from "vitest";
import { calculateImpact, calcCADR, co2ToTreeEquivalent } from "@/lib/aqi/impactCalculator";
import type { PersonaConfig } from "@/lib/aqi/types";

describe("Impact Calculator", () => {
  it("calculates CO2e avoided correctly for car -> metro", () => {
    const config: PersonaConfig = {
      type: "commuter",
      commuteMode: "car",
      commuteDistanceKm: 10,
      homeSizeSqft: 500,
      roomCount: 2,
    };
    const result = calculateImpact(config, 100);
    expect(result.co2eAvoidedKgPerDay).toBeCloseTo(3.46, 1);
    expect(result.pm25SavedUgPerDay).toBeGreaterThan(0);
    expect(result.recommendedMode).toBeTruthy();
  });

  it("gives zero CO2e avoided when already on metro", () => {
    const config: PersonaConfig = {
      type: "commuter",
      commuteMode: "metro",
      commuteDistanceKm: 10,
    };
    const result = calculateImpact(config, 50);
    expect(result.co2eAvoidedKgPerDay).toBe(0);
    expect(result.pm25SavedUgPerDay).toBe(0);
  });

  it("two-wheeler produces higher PM2.5 exposure savings than car when shifting to metro", () => {
    const carConfig: PersonaConfig = { type: "commuter", commuteMode: "car", commuteDistanceKm: 10 };
    const twConfig: PersonaConfig = { type: "commuter", commuteMode: "two_wheeler", commuteDistanceKm: 10 };
    const carResult = calculateImpact(carConfig, 100);
    const twResult = calculateImpact(twConfig, 100);
    expect(twResult.pm25ExposureReductionPercent).toBeGreaterThan(carResult.pm25ExposureReductionPercent);
    expect(twResult.pm25SavedUgPerDay).toBeGreaterThan(carResult.pm25SavedUgPerDay);
  });

  it("handles stay-at-home senior persona without assuming car commute", () => {
    const config: PersonaConfig = {
      type: "senior",
      hasSeniorMember: true,
      hasAsthmaticMember: true,
      homeSizeSqft: 400,
      roomCount: 2,
    };
    const result = calculateImpact(config, 150);
    expect(result.recommendedMode).toContain("Indoor");
    expect(result.pm25ExposureReductionPercent).toBe(65);
    expect(result.pm25SavedUgPerDay).toBeGreaterThan(1000);
  });

  it("models neighborhood collective savings for RWA community persona", () => {
    const config: PersonaConfig = {
      type: "community",
      homeSizeSqft: 1200,
      roomCount: 5,
    };
    const result = calculateImpact(config, 120);
    expect(result.recommendedMode).toContain("RWA");
    expect(result.co2eAvoidedKgPerDay).toBeGreaterThan(50);
    expect(result.treeEquivalent).toBeGreaterThan(500);
  });

  it("calculates CADR correctly for 150 sqft and 300 sqft rooms", () => {
    expect(calcCADR(150)).toBeCloseTo(113, 0);
    expect(calcCADR(300)).toBeCloseTo(225, 0);
  });

  it("converts CO2e to tree equivalent accurately", () => {
    expect(co2ToTreeEquivalent(3)).toBeCloseTo(50.3, 0);
  });

  it("calculates CADR per average room in multi-room homes", () => {
    const config: PersonaConfig = {
      type: "family",
      commuteMode: "car",
      commuteDistanceKm: 8,
      homeSizeSqft: 900,
      roomCount: 3,
    };
    const result = calculateImpact(config, 80);
    expect(result.cadrRequiredCfm).toBeCloseTo(225, 0);
  });
});
