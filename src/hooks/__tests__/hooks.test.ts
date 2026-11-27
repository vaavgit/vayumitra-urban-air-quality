import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useAQData } from "@/hooks/useAQData";
import { usePlan } from "@/hooks/usePlan";
import { useChat } from "@/hooks/useChat";

const MOCK_AQ_RESULT = {
  aqData: {
    location: { name: "Delhi", displayName: "Delhi, India", latitude: 28.65, longitude: 77.23, country: "India" },
    current: {
      pm2_5: 90,
      pm10: 150,
      nitrogen_dioxide: 40,
      sulphur_dioxide: 12,
      ozone: 30,
      carbon_monoxide: 1.1,
      us_aqi: 170,
      european_aqi: 80,
      time: "2026-11-27T12:00",
    },
    hourly: { time: ["2026-11-27T12:00"], pm2_5: [90], pm10: [150], us_aqi: [170], nitrogen_dioxide: [40], ozone: [30] },
    weather: { temperature_2m: 22, relative_humidity_2m: 55, wind_speed_10m: 8, wind_direction_10m: 270, precipitation: 0, time: "2026-11-27T12:00" },
    source: "Open-Meteo" as const,
    fetchedAt: "27/11/2026, 12:00:00 pm",
  },
  naqi: {
    aqi: 200,
    category: "Moderate" as const,
    color: "#ffff00",
    dominantPollutant: "PM2.5",
    subIndices: { "PM2.5": 200 },
    healthMessage: "Sensitive groups take care",
  },
  diurnalWindows: [],
};

describe("Custom Domain Hooks", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("useAQData fetches by city, by coordinates, supports external data and refresh", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      json: async () => MOCK_AQ_RESULT,
    } as Response);

    const { result } = renderHook(() => useAQData());

    await act(async () => {
      await result.current.fetchByCity("Delhi");
    });
    expect(result.current.data?.naqi.aqi).toBe(200);
    expect(result.current.error).toBeNull();

    await act(async () => {
      await result.current.fetchByLocation(19.07, 72.87, "Mumbai, Maharashtra");
    });
    expect(fetchMock).toHaveBeenLastCalledWith(
      "/api/air-quality?lat=19.07&lon=72.87&city=Mumbai%2C%20Maharashtra",
      expect.any(Object)
    );

    act(() => {
      result.current.setExternalData(MOCK_AQ_RESULT);
    });
    expect(result.current.data?.aqData.location.name).toBe("Delhi");

    await act(async () => {
      result.current.refresh();
    });
    expect(fetchMock).toHaveBeenCalledTimes(3);
  });

  it("useAQData captures error responses and handles AbortError silently", async () => {
    vi.spyOn(globalThis, "fetch")
      .mockResolvedValueOnce({
        ok: false,
        status: 404,
        json: async () => ({ error: "City not found" }),
      } as Response)
      .mockRejectedValueOnce(new DOMException("Aborted", "AbortError"));

    const { result } = renderHook(() => useAQData());

    await act(async () => {
      await result.current.fetchByCity("InvalidPlace");
    });
    expect(result.current.error).toBe("City not found");

    await act(async () => {
      await result.current.fetchByCity("CancelledPlace");
    });
    expect(result.current.error).toBeNull();
  });

  it("usePlan generates a plan and sets error cleanly on failure", async () => {
    vi.spyOn(globalThis, "fetch")
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ ...MOCK_AQ_RESULT, plan: { confidence: "ai", summary: "OK" }, windows: [], impact: {} }),
      } as Response)
      .mockResolvedValueOnce({
        ok: false,
        status: 502,
        json: async () => ({ error: "Plan service unavailable" }),
      } as Response);

    const { result } = renderHook(() => usePlan());
    const persona = { type: "commuter" as const, commuteMode: "car" as const, commuteDistanceKm: 10 };

    await act(async () => {
      const ok = await result.current.generatePlan("Delhi", persona);
      expect(ok?.plan.confidence).toBe("ai");
    });
    expect(result.current.result?.plan.summary).toBe("OK");

    await act(async () => {
      const failed = await result.current.generatePlan("Delhi", persona);
      expect(failed).toBeNull();
    });
    expect(result.current.error).toBe("Plan service unavailable");
  });

  it("useChat maintains stateful interactionId across turns and resets cleanly on clearChat", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch")
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ reply: "Wear an N95 mask today.", interactionId: "int-turn-1" }),
      } as Response)
      .mockResolvedValueOnce({
        ok: false,
        status: 500,
        json: async () => ({ error: "Server error" }),
      } as Response);

    const { result } = renderHook(() => useChat());
    const ctx = {
      cityName: "Delhi",
      aqi: 210,
      category: "Poor",
      dominantPollutant: "PM2.5",
      pm25: 100,
      pm10: 180,
      persona: "commuter",
    };

    await act(async () => {
      await result.current.sendMessage("Should I wear a mask?", ctx);
    });
    expect(result.current.messages).toHaveLength(3);
    expect(result.current.messages[2].content).toContain("N95");

    await act(async () => {
      await result.current.sendMessage("Follow up", ctx);
    });
    expect(fetchMock.mock.calls[1][1]?.body).toContain("int-turn-1");
    expect(result.current.error).toBe("Server error");

    act(() => {
      result.current.clearChat();
    });
    expect(result.current.messages).toHaveLength(1);
    expect(result.current.error).toBeNull();
  });
});
