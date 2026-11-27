import { describe, it, expect } from "vitest";
import { buildDeterministicPlan } from "@/lib/aqi/deterministicPlan";
import { calculateCPCBNAQI } from "@/lib/aqi/cpcbNaqi";
import { calculateImpact } from "@/lib/aqi/impactCalculator";
import type { DiurnalWindow, PersonaConfig } from "@/lib/aqi/types";

const WINDOWS: DiurnalWindow[] = [
  { startHour: 13, endHour: 15, startIST: "1:00 pm", endIST: "3:00 pm", avgPM25: 52, avgWindSpeed: 9, quality: "Fair", label: "Fair" },
  { startHour: 16, endHour: 18, startIST: "4:00 pm", endIST: "6:00 pm", avgPM25: 60, avgWindSpeed: 7, quality: "Fair", label: "Fair" },
];

describe("buildDeterministicPlan – uncovered branches", () => {
  it("handles walk mode with high AQI → recommends Metro/N95", () => {
    const persona: PersonaConfig = { type: "commuter", commuteMode: "walk", commuteDistanceKm: 3 };
    const naqi = calculateCPCBNAQI({ pm2_5: 220, pm10: 340 });
    const impact = calculateImpact(persona, 220);
    const plan = buildDeterministicPlan({ naqi, windows: WINDOWS, impact, persona, cityName: "Delhi" });
    expect(plan.commuteAlternative.recommended).toContain("Metro");
  });

  it("handles cycle mode with moderate AQI → stays optimal", () => {
    const persona: PersonaConfig = { type: "commuter", commuteMode: "cycle", commuteDistanceKm: 5 };
    const naqi = calculateCPCBNAQI({ pm2_5: 50, pm10: 90 });
    const impact = calculateImpact(persona, 100);
    const plan = buildDeterministicPlan({ naqi, windows: WINDOWS, impact, persona, cityName: "Pune" });
    expect(plan.commuteAlternative.recommended).toContain("Optimal");
  });

  it("uses second window in evening timing when two windows exist", () => {
    const persona: PersonaConfig = { type: "family", commuteMode: "car", commuteDistanceKm: 10 };
    const naqi = calculateCPCBNAQI({ pm2_5: 90, pm10: 130 });
    const impact = calculateImpact(persona, 150);
    const plan = buildDeterministicPlan({ naqi, windows: WINDOWS, impact, persona, cityName: "Mumbai" });
    expect(plan.eveningRoutine.timing).toContain("4:00 pm");
  });

  it("falls back to default best time when no windows provided", () => {
    const persona: PersonaConfig = { type: "commuter", commuteMode: "car", commuteDistanceKm: 10 };
    const naqi = calculateCPCBNAQI({ pm2_5: 150, pm10: 230 });
    const impact = calculateImpact(persona, 200);
    const plan = buildDeterministicPlan({ naqi, windows: [], impact, persona, cityName: "Kolkata" });
    expect(plan.summary).toContain("Kolkata");
    expect(plan.morningRoutine.recommended.length).toBeGreaterThan(0);
  });

  it("metro commuter at good AQI stays optimal", () => {
    const persona: PersonaConfig = { type: "commuter", commuteMode: "metro", commuteDistanceKm: 15 };
    const naqi = calculateCPCBNAQI({ pm2_5: 25, pm10: 50 });
    const impact = calculateImpact(persona, 50);
    const plan = buildDeterministicPlan({ naqi, windows: WINDOWS, impact, persona, cityName: "Hyderabad" });
    expect(plan.commuteAlternative.recommended).toContain("Optimal");
  });
});
