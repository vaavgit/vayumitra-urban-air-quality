import { describe, it, expect, vi, beforeEach } from "vitest";
import { NextRequest } from "next/server";

const mocks = vi.hoisted(() => ({
  interactionsCreate: vi.fn(),
  geocodeCity: vi.fn(),
  resolveIndianLocation: vi.fn(),
  fetchFullAQData: vi.fn(),
}));

vi.mock("@google/genai", () => ({
  GoogleGenAI: class MockGoogleGenAI {
    interactions = {
      create: mocks.interactionsCreate,
    };
  },
}));

vi.mock("@/lib/aqi/providers/openMeteo", () => ({
  geocodeCity: mocks.geocodeCity,
  resolveIndianLocation: mocks.resolveIndianLocation,
  fetchFullAQData: mocks.fetchFullAQData,
}));

import { GET as getAirQuality } from "@/app/api/air-quality/route";
import { POST as postPlan } from "@/app/api/plan/route";
import { POST as postChat } from "@/app/api/chat/route";

const MOCK_LOCATION = {
  name: "Delhi",
  displayName: "Delhi, National Capital Territory of Delhi",
  latitude: 28.65195,
  longitude: 77.23149,
  state: "National Capital Territory of Delhi",
  country: "India",
};

const MOCK_AQ_RESPONSE = {
  location: MOCK_LOCATION,
  current: {
    pm2_5: 120,
    pm10: 210,
    nitrogen_dioxide: 48,
    sulphur_dioxide: 12,
    ozone: 32,
    carbon_monoxide: 1.4,
    us_aqi: 185,
    european_aqi: 95,
    time: "2026-11-27T12:00",
  },
  hourly: {
    time: Array.from({ length: 48 }, (_, i) => {
      const day = i < 24 ? "27" : "28";
      const hr = String(i % 24).padStart(2, "0");
      return `2026-11-${day}T${hr}:00`;
    }),
    pm2_5: Array.from({ length: 48 }, (_, i) => (i % 24 === 14 ? 42 : 125)),
    pm10: Array(48).fill(210),
    us_aqi: Array(48).fill(180),
    nitrogen_dioxide: Array(48).fill(45),
    ozone: Array(48).fill(35),
    wind_speed_10m: Array(48).fill(8.5),
  },
  weather: {
    temperature_2m: 22,
    relative_humidity_2m: 58,
    wind_speed_10m: 8.5,
    wind_direction_10m: 290,
    precipitation: 0,
    time: "2026-11-27T12:00",
  },
  source: "Open-Meteo" as const,
  fetchedAt: "27/11/2026, 12:30:00 pm",
};

describe("API Routes", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    delete process.env.GEMINI_API_KEY;
    mocks.resolveIndianLocation.mockResolvedValue(MOCK_LOCATION);
    mocks.fetchFullAQData.mockResolvedValue(MOCK_AQ_RESPONSE);
  });

  describe("GET /api/air-quality", () => {
    it("returns 400 when neither city nor coordinates are supplied", async () => {
      const req = new NextRequest("http://localhost:3000/api/air-quality");
      const res = await getAirQuality(req);
      expect(res.status).toBe(400);
    });

    it("returns 404 when city is not found in India", async () => {
      mocks.resolveIndianLocation.mockResolvedValue(null);
      const req = new NextRequest("http://localhost:3000/api/air-quality?city=Atlantis999");
      const res = await getAirQuality(req);
      expect(res.status).toBe(404);
    });

    it("returns live CPCB NAQI and diurnal windows for valid Indian city", async () => {
      const req = new NextRequest("http://localhost:3000/api/air-quality?city=Delhi");
      const res = await getAirQuality(req);
      expect(res.status).toBe(200);
      const body = await res.json();
      expect(body.aqData.source).toBe("Open-Meteo");
      expect(body.naqi.aqi).toBeGreaterThan(200);
      expect(body.naqi.category).toBe("Poor");
      expect(body.diurnalWindows.length).toBeGreaterThan(0);
    });
  });

  describe("POST /api/plan", () => {
    it("returns 400 on invalid request payload", async () => {
      const req = new NextRequest("http://localhost:3000/api/plan", {
        method: "POST",
        body: JSON.stringify({ city: "D", persona: { type: "invalid" } }),
      });
      const res = await postPlan(req);
      expect(res.status).toBe(400);
    });

    it("falls back cleanly to deterministic plan when GEMINI_API_KEY is unset", async () => {
      const req = new NextRequest("http://localhost:3000/api/plan", {
        method: "POST",
        body: JSON.stringify({
          city: "Delhi",
          persona: { type: "commuter", commuteMode: "car", commuteDistanceKm: 12 },
        }),
      });
      const res = await postPlan(req);
      expect(res.status).toBe(200);
      const body = await res.json();
      expect(body.plan.confidence).toBe("deterministic");
      expect(body.plan.commuteAlternative.co2eSavedKgPerDay).toBeGreaterThan(0);
      expect(mocks.interactionsCreate).not.toHaveBeenCalled();
    });

    it("uses Gemini 3.8 Flash and enforces deterministic impact numbers when API key is configured", async () => {
      process.env.GEMINI_API_KEY = "test-key";
      mocks.interactionsCreate.mockResolvedValue({
        id: "int-123",
        output_text: JSON.stringify({
          morningRoutine: {
            timeRange: "6 AM - 10 AM",
            recommended: ["Wear N95 mask outdoors"],
            avoid: ["Jogging outdoors"],
            timing: "Cleanest window at 2 PM",
            co2eImpact: "Saves 4.15 kg CO2e",
            pm25Impact: "50% exposure drop",
          },
          afternoonRoutine: {
            timeRange: "12 PM - 4 PM",
            recommended: ["Brief ventilation at 2 PM"],
            avoid: ["Traffic intersections"],
            timing: "Boundary layer peaks at 2 PM",
            co2eImpact: "Combine errands",
            pm25Impact: "Reduces dose",
          },
          eveningRoutine: {
            timeRange: "5 PM - 9 PM",
            recommended: ["Keep windows sealed"],
            avoid: ["Incense indoors"],
            timing: "Seal before 5 PM",
            co2eImpact: "Zero idling",
            pm25Impact: "Prevents inversion spikes",
          },
          iaqHacks: [
            {
              title: "Kitchen Exhaust",
              description: "Run exhaust fan while cooking",
              costTier: "Free",
              impact: "High",
              priority: 1,
            },
          ],
          commuteAlternative: {
            current: "Private Car (Petrol)",
            recommended: "Metro / Suburban Rail",
            co2eSavedKgPerDay: 9999, // Verify server overwrites hallucinated metric!
            pm25ReductionPercent: 99,
            treeEquivalent: 999,
            justification: "Metro cuts exposure during Delhi Poor AQI conditions.",
          },
          summary: "Delhi AQI is elevated; prioritize Metro commute and N95 protection.",
        }),
      });

      const req = new NextRequest("http://localhost:3000/api/plan", {
        method: "POST",
        body: JSON.stringify({
          city: "Delhi",
          persona: { type: "commuter", commuteMode: "car", commuteDistanceKm: 10 },
        }),
      });
      const res = await postPlan(req);
      expect(res.status).toBe(200);
      const body = await res.json();
      expect(body.plan.confidence).toBe("ai");
      // Server enforces exact deterministic impact metrics
      expect(body.plan.commuteAlternative.co2eSavedKgPerDay).toBeCloseTo(3.46, 1);
      expect(body.plan.commuteAlternative.pm25ReductionPercent).toBe(50);
    });

    it("automatically fails over to gemini-3.5-flash-lite if gemini-3.8-flash returns 503", async () => {
      process.env.GEMINI_API_KEY = "test-key";
      const validPlanPayload = {
        morningRoutine: {
          timeRange: "6 AM - 10 AM",
          recommended: ["Wear N95"],
          avoid: ["Outdoor run"],
          timing: "Afternoon clean window",
          co2eImpact: "Saves 3.46 kg",
          pm25Impact: "50% drop",
        },
        afternoonRoutine: {
          timeRange: "12 PM - 4 PM",
          recommended: ["Ventilate briefly"],
          avoid: ["Peak road dust"],
          timing: "Window peaks 2 PM",
          co2eImpact: "Trip chaining",
          pm25Impact: "Lower exposure",
        },
        eveningRoutine: {
          timeRange: "5 PM - 9 PM",
          recommended: ["Seal drafts"],
          avoid: ["Incense"],
          timing: "Before 5 PM",
          co2eImpact: "Zero idling",
          pm25Impact: "Stops inversion PM2.5",
        },
        iaqHacks: [
          {
            title: "Exhaust Fan",
            description: "Run exhaust fan while cooking",
            costTier: "Free",
            impact: "High",
            priority: 1,
          },
        ],
        commuteAlternative: {
          current: "Private Car (Petrol)",
          recommended: "Metro",
          co2eSavedKgPerDay: 3.46,
          pm25ReductionPercent: 50,
          treeEquivalent: 58,
          justification: "Metro minimizes commute exposure.",
        },
        summary: "Fallback Gemini model succeeded.",
      };

      mocks.interactionsCreate
        .mockRejectedValueOnce(new Error("503 gemini-3.8-flash is currently experiencing high demand"))
        .mockResolvedValueOnce({
          id: "int-fallback",
          output_text: JSON.stringify(validPlanPayload),
        });

      const req = new NextRequest("http://localhost:3000/api/plan", {
        method: "POST",
        body: JSON.stringify({
          city: "Delhi",
          persona: { type: "commuter", commuteMode: "car", commuteDistanceKm: 10 },
        }),
      });
      const res = await postPlan(req);
      expect(res.status).toBe(200);
      const body = await res.json();
      expect(body.plan.confidence).toBe("ai");
      expect(mocks.interactionsCreate).toHaveBeenCalledTimes(2);
      expect(mocks.interactionsCreate.mock.calls[0][0].model).toBe("gemini-3.8-flash");
      expect(mocks.interactionsCreate.mock.calls[1][0].model).toBe("gemini-3.5-flash-lite");
    });
  });

  describe("POST /api/chat", () => {
    it("handles null interactionId and responds via grounded fallback when key absent", async () => {
      const req = new NextRequest("http://localhost:3000/api/chat", {
        method: "POST",
        body: JSON.stringify({
          message: "Should I wear a mask today?",
          interactionId: null,
          context: {
            cityName: "Delhi",
            aqi: 250,
            category: "Poor",
            dominantPollutant: "PM2.5",
            pm25: 105,
            pm10: 190,
            persona: "commuter",
          },
        }),
      });
      const res = await postChat(req);
      expect(res.status).toBe(200);
      const body = await res.json();
      expect(body.reply).toContain("N95");
    });
  });
});
