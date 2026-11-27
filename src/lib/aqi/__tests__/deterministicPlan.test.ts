import { describe, it, expect } from "vitest";
import { buildDeterministicPlan } from "@/lib/aqi/deterministicPlan";
import { calculateCPCBNAQI } from "@/lib/aqi/cpcbNaqi";
import { calculateImpact } from "@/lib/aqi/impactCalculator";
import type { DiurnalWindow, PersonaConfig } from "@/lib/aqi/types";

const SAMPLE_WINDOWS: DiurnalWindow[] = [
  {
    startHour: 13,
    endHour: 15,
    startIST: "1:00 pm",
    endIST: "3:00 pm",
    avgPM25: 52.4,
    avgWindSpeed: 9.2,
    quality: "Fair",
    label: "⚠️ Fair – Sensitive groups use mask",
  },
];

describe("Deterministic Plan Generator", () => {
  it("builds a complete 3-pillar plan for severe Delhi commuter conditions", () => {
    const persona: PersonaConfig = {
      type: "commuter",
      commuteMode: "car",
      commuteDistanceKm: 15,
      homeSizeSqft: 600,
      roomCount: 2,
      hasAirPurifier: false,
    };
    const naqi = calculateCPCBNAQI({ pm2_5: 260, pm10: 390 });
    const impact = calculateImpact(persona, 260);
    const plan = buildDeterministicPlan({
      naqi,
      windows: SAMPLE_WINDOWS,
      impact,
      persona,
      cityName: "Delhi",
    });

    expect(plan.confidence).toBe("deterministic");
    expect(plan.summary).toContain("Delhi");
    expect(plan.morningRoutine.recommended.length).toBeGreaterThanOrEqual(2);
    expect(plan.eveningRoutine.avoid).toContain("Opening windows after 5 PM");
    expect(plan.iaqHacks.some((h) => h.costTier === "Free")).toBe(true);
    expect(plan.iaqHacks.some((h) => h.costTier === "DIY")).toBe(true);
    expect(plan.iaqHacks.some((h) => h.costTier === "Appliance")).toBe(true);
    expect(plan.commuteAlternative.recommended).toContain("Metro");
    expect(plan.commuteAlternative.co2eSavedKgPerDay).toBeGreaterThan(5);
  });

  it("tailors purifier advice when household already owns an air purifier", () => {
    const persona: PersonaConfig = {
      type: "senior",
      commuteMode: "none",
      hasSeniorMember: true,
      hasAsthmaticMember: true,
      hasAirPurifier: true,
      homeSizeSqft: 400,
      roomCount: 2,
    };
    const naqi = calculateCPCBNAQI({ pm2_5: 140, pm10: 210, hasAsthma: true });
    const impact = calculateImpact(persona, 140);
    const plan = buildDeterministicPlan({
      naqi,
      windows: SAMPLE_WINDOWS,
      impact,
      persona,
      cityName: "Patna",
    });

    const applianceHack = plan.iaqHacks.find((h) => h.costTier === "Appliance");
    expect(applianceHack?.description).toContain("existing air purifier");
    expect(plan.commuteAlternative.current).toContain("Errands");
  });

  it("includes neighborhood RWA actions for community coordinator", () => {
    const persona: PersonaConfig = {
      type: "community",
      homeSizeSqft: 1200,
      roomCount: 5,
    };
    const naqi = calculateCPCBNAQI({ pm2_5: 45, pm10: 85 });
    const impact = calculateImpact(persona, 45);
    const plan = buildDeterministicPlan({
      naqi,
      windows: SAMPLE_WINDOWS,
      impact,
      persona,
      cityName: "Bengaluru",
    });

    expect(plan.commuteAlternative.recommended).toContain("RWA");
    expect(plan.eveningRoutine.recommended.some((r) => r.includes("garbage"))).toBe(true);
  });
});
