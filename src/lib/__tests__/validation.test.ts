import { describe, it, expect } from "vitest";
import {
  CityQuerySchema,
  GeocodeSuggestSchema,
  PersonaConfigSchema,
  PlanRequestSchema,
  ChatRequestSchema,
  AIPlanResponseSchema,
} from "@/lib/validation";

describe("CityQuerySchema", () => {
  it("accepts city-only query", () => {
    expect(CityQuerySchema.safeParse({ city: "Delhi" }).success).toBe(true);
  });

  it("accepts lat/lon only query", () => {
    expect(CityQuerySchema.safeParse({ lat: 28.6, lon: 77.2 }).success).toBe(true);
  });

  it("accepts city + lat/lon combined", () => {
    expect(CityQuerySchema.safeParse({ city: "Delhi", lat: 28.6, lon: 77.2 }).success).toBe(true);
  });

  it("rejects when neither city nor lat/lon provided", () => {
    expect(CityQuerySchema.safeParse({}).success).toBe(false);
  });

  it("rejects city shorter than 2 chars", () => {
    expect(CityQuerySchema.safeParse({ city: "D" }).success).toBe(false);
  });

  it("rejects lat out of range", () => {
    expect(CityQuerySchema.safeParse({ lat: 200, lon: 77 }).success).toBe(false);
  });
});

describe("GeocodeSuggestSchema", () => {
  it("accepts valid query", () => {
    expect(GeocodeSuggestSchema.safeParse({ q: "Del" }).success).toBe(true);
  });

  it("rejects query shorter than 2 chars", () => {
    expect(GeocodeSuggestSchema.safeParse({ q: "D" }).success).toBe(false);
  });

  it("rejects query longer than 80 chars", () => {
    expect(GeocodeSuggestSchema.safeParse({ q: "a".repeat(81) }).success).toBe(false);
  });
});

describe("PersonaConfigSchema", () => {
  it("accepts valid commuter config", () => {
    const result = PersonaConfigSchema.safeParse({
      type: "commuter",
      commuteMode: "car",
      commuteDistanceKm: 15,
    });
    expect(result.success).toBe(true);
  });

  it("accepts valid senior config", () => {
    expect(PersonaConfigSchema.safeParse({ type: "senior", hasSeniorMember: true }).success).toBe(true);
  });

  it("rejects invalid persona type", () => {
    expect(PersonaConfigSchema.safeParse({ type: "invalid" }).success).toBe(false);
  });

  it("rejects invalid commute mode", () => {
    expect(PersonaConfigSchema.safeParse({ type: "commuter", commuteMode: "jetpack" }).success).toBe(false);
  });

  it("rejects commuteDistanceKm below minimum", () => {
    expect(PersonaConfigSchema.safeParse({ type: "commuter", commuteDistanceKm: 0.1 }).success).toBe(false);
  });
});

describe("PlanRequestSchema", () => {
  it("accepts valid plan request", () => {
    const result = PlanRequestSchema.safeParse({
      city: "Delhi",
      persona: { type: "commuter", commuteMode: "car", commuteDistanceKm: 10 },
    });
    expect(result.success).toBe(true);
  });

  it("rejects when city is missing", () => {
    expect(PlanRequestSchema.safeParse({ persona: { type: "family" } }).success).toBe(false);
  });
});

describe("ChatRequestSchema", () => {
  it("accepts valid chat request", () => {
    const result = ChatRequestSchema.safeParse({
      message: "Is air quality safe?",
      context: {
        cityName: "Delhi",
        aqi: 177,
        category: "Moderate",
        dominantPollutant: "PM2.5",
        pm25: 82,
        pm10: 84,
        persona: "commuter",
      },
    });
    expect(result.success).toBe(true);
  });

  it("rejects empty message", () => {
    const result = ChatRequestSchema.safeParse({
      message: "",
      context: { cityName: "Delhi", aqi: 177, category: "Moderate", dominantPollutant: "PM2.5", pm25: 82, pm10: 84, persona: "commuter" },
    });
    expect(result.success).toBe(false);
  });

  it("accepts null interactionId", () => {
    const result = ChatRequestSchema.safeParse({
      message: "Hello",
      interactionId: null,
      context: { cityName: "Delhi", aqi: 100, category: "Good", dominantPollutant: "O3", pm25: 20, pm10: 30, persona: "family" },
    });
    expect(result.success).toBe(true);
  });
});

describe("AIPlanResponseSchema", () => {
  const validRoutine = {
    timeRange: "6:00 AM – 9:00 AM",
    recommended: ["Wear N95 mask"],
    avoid: ["Outdoor exercise"],
    timing: "Early morning",
    co2eImpact: "Low emissions",
    pm25Impact: "High risk",
  };

  it("accepts valid plan response", () => {
    const result = AIPlanResponseSchema.safeParse({
      morningRoutine: validRoutine,
      afternoonRoutine: validRoutine,
      eveningRoutine: validRoutine,
      iaqHacks: [{ title: "Open windows", description: "Flush air", costTier: "Free", impact: "High", priority: 1 }],
      commuteAlternative: {
        current: "Car",
        recommended: "Metro",
        co2eSavedKgPerDay: 3.5,
        pm25ReductionPercent: 40,
        treeEquivalent: 58,
        justification: "Metro is cleaner",
      },
      summary: "Air quality is moderate today.",
    });
    expect(result.success).toBe(true);
  });

  it("rejects plan with invalid costTier", () => {
    const result = AIPlanResponseSchema.safeParse({
      morningRoutine: validRoutine,
      afternoonRoutine: validRoutine,
      eveningRoutine: validRoutine,
      iaqHacks: [{ title: "Test", description: "Test", costTier: "Expensive", impact: "High", priority: 1 }],
      commuteAlternative: { current: "Car", recommended: "Metro", co2eSavedKgPerDay: 1, pm25ReductionPercent: 10, treeEquivalent: 5, justification: "Better" },
      summary: "Test",
    });
    expect(result.success).toBe(false);
  });
});
