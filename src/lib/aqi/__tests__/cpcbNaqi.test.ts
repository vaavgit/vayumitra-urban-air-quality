import { describe, it, expect } from "vitest";
import { calculateCPCBNAQI } from "@/lib/aqi/cpcbNaqi";

describe("CPCB NAQI Calculator", () => {
  it("classifies Good air quality correctly", () => {
    const result = calculateCPCBNAQI({ pm2_5: 15, pm10: 30 });
    expect(result.category).toBe("Good");
    expect(result.aqi).toBeLessThanOrEqual(50);
  });

  it("classifies Satisfactory air quality correctly", () => {
    const result = calculateCPCBNAQI({ pm2_5: 45, pm10: 75 });
    expect(result.category).toBe("Satisfactory");
    expect(result.aqi).toBeGreaterThan(50);
    expect(result.aqi).toBeLessThanOrEqual(100);
  });

  it("classifies Moderate air quality correctly", () => {
    const result = calculateCPCBNAQI({ pm2_5: 75, pm10: 150 });
    expect(result.category).toBe("Moderate");
    expect(result.aqi).toBeGreaterThan(100);
    expect(result.aqi).toBeLessThanOrEqual(200);
  });

  it("classifies Poor air quality correctly", () => {
    const result = calculateCPCBNAQI({ pm2_5: 100, pm10: 300 });
    expect(result.category).toBe("Poor");
    expect(result.aqi).toBeGreaterThan(200);
    expect(result.aqi).toBeLessThanOrEqual(300);
  });

  it("classifies Very Poor correctly (PM2.5 dominant)", () => {
    const result = calculateCPCBNAQI({ pm2_5: 180, pm10: 400 });
    expect(result.category).toBe("Very Poor");
    expect(result.aqi).toBeGreaterThan(300);
  });

  it("classifies Severe correctly", () => {
    const result = calculateCPCBNAQI({ pm2_5: 300, pm10: 500 });
    expect(result.category).toBe("Severe");
    expect(result.aqi).toBeGreaterThanOrEqual(401);
  });

  it("identifies dominant pollutant", () => {
    const result = calculateCPCBNAQI({ pm2_5: 15, pm10: 450, no2: 10 });
    expect(result.dominantPollutant).toBe("PM10");
  });

  it("calculates PM2.5 as dominant when it's highest", () => {
    const result = calculateCPCBNAQI({ pm2_5: 200, pm10: 100 });
    expect(result.dominantPollutant).toBe("PM2.5");
  });

  it("includes health message for all categories", () => {
    const result = calculateCPCBNAQI({ pm2_5: 150, pm10: 200 });
    expect(result.healthMessage).toBeTruthy();
    expect(result.healthMessage.length).toBeGreaterThan(10);
  });

  it("returns correct color for Severe", () => {
    const result = calculateCPCBNAQI({ pm2_5: 300, pm10: 500 });
    expect(result.color).toBe("#7030a0");
  });

  it("includes sub-indices for all provided pollutants", () => {
    const result = calculateCPCBNAQI({ pm2_5: 50, pm10: 80, no2: 50, so2: 30 });
    expect(result.subIndices["PM2.5"]).toBeDefined();
    expect(result.subIndices["PM10"]).toBeDefined();
    expect(result.subIndices["NO₂"]).toBeDefined();
    expect(result.subIndices["SO₂"]).toBeDefined();
  });

  it("returns asthma-specific health message when hasAsthma=true", () => {
    const noAsthma = calculateCPCBNAQI({ pm2_5: 75, pm10: 150 });
    const withAsthma = calculateCPCBNAQI({ pm2_5: 75, pm10: 150, hasAsthma: true });
    expect(withAsthma.healthMessage).toContain("inhaler");
    expect(noAsthma.healthMessage).not.toContain("inhaler");
  });
});
