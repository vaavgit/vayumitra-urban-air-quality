import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
  matchIndianStateQuery,
  geocodeCity,
  fetchAirQuality,
  fetchWeather,
  resolveIndianLocation,
  fetchFullAQData,
} from "@/lib/aqi/providers/openMeteo";

describe("Open-Meteo Provider & State Matcher", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("matches all direct Indian state/UT names and rejects unknown queries", () => {
    const queries = [
      "himachal pradesh", "hp", "uttarakhand", "jammu and kashmir", "ladakh",
      "punjab", "haryana", "new delhi", "uttar pradesh", "rajasthan", "gujarat",
      "maharashtra", "goa", "madhya pradesh", "chhattisgarh", "bihar",
      "jharkhand", "west bengal", "odisha", "sikkim", "assam", "meghalaya",
      "arunachal pradesh", "nagaland", "manipur", "mizoram", "tripura",
      "karnataka", "telangana", "andhra pradesh", "tamil nadu", "kerala",
      "puducherry", "andaman and nicobar", "lakshadweep", "dadra and nagar haveli",
    ];
    for (const q of queries) {
      expect(matchIndianStateQuery(q), `Expected match for: ${q}`).not.toBeNull();
    }
    expect(matchIndianStateQuery("atlantis")).toBeNull();
    expect(matchIndianStateQuery("")).toBeNull();
  });

  it("geocodes cities, merges partial state prefix suggestions, and caches results", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      json: async () => ({
        results: [
          { name: "Shimla", admin1: "Himachal Pradesh", latitude: 31.1, longitude: 77.17 },
          { name: "Solan", admin1: "Himachal Pradesh", latitude: 30.9, longitude: 77.1 },
        ],
      }),
    } as Response);

    const results = await geocodeCity("Hima");
    expect(results.some((r) => r.name === "Shimla")).toBe(true);
    expect(results.some((r) => r.name === "Solan")).toBe(true);

    // Second call uses TTL cache
    const cached = await geocodeCity("hima");
    expect(cached).toEqual(results);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("falls back to canonical state capital if geocoding HTTP request fails on state name", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce({
      ok: false,
      status: 503,
    } as Response);

    const results = await geocodeCity("Sikkim");
    expect(results).toHaveLength(1);
    expect(results[0].name).toBe("Gangtok");
  });

  it("throws when geocoding HTTP fails for non-state city query", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce({
      ok: false,
      status: 500,
    } as Response);

    await expect(geocodeCity("UnknownCityXYZ")).rejects.toThrow("Geocoding failed: 500");
  });

  it("fetches air quality + weather in parallel and converts CO µg to mg/m³", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockImplementation(async (input) => {
      const url = String(input);
      if (url.includes("air-quality-api")) {
        return {
          ok: true,
          json: async () => ({
            current: {
              pm2_5: 85,
              pm10: 140,
              nitrogen_dioxide: 35,
              sulphur_dioxide: 10,
              ozone: 42,
              carbon_monoxide: 1500,
              us_aqi: 166,
              european_aqi: 75,
              time: "2026-11-27T14:00",
            },
            hourly: {
              time: ["2026-11-27T14:00", "2026-11-27T15:00"],
              pm2_5: [80, 75],
              pm10: [130, 125],
              us_aqi: [160, 155],
              nitrogen_dioxide: [30, 28],
              ozone: [40, 42],
            },
          }),
        } as Response;
      }
      return {
        ok: true,
        json: async () => ({
          current: {
            temperature_2m: 21.5,
            relative_humidity_2m: 62,
            wind_speed_10m: 9.2,
            wind_direction_10m: 280,
            precipitation: 0,
            time: "2026-11-27T14:00",
          },
          hourly: { wind_speed_10m: [9.2, 10.1] },
        }),
      } as Response;
    });

    const location = {
      name: "TestCity",
      displayName: "TestCity, India",
      latitude: 26.555,
      longitude: 80.111,
      country: "India",
    };

    const full = await fetchFullAQData(26.555, 80.111, location);
    expect(full.current.carbon_monoxide).toBeCloseTo(1.5, 2);
    expect(full.hourly.wind_speed_10m).toEqual([9.2, 10.1]);
    expect(full.source).toBe("Open-Meteo");
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("throws descriptive errors when air quality or weather upstream returns non-OK", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce({ ok: false, status: 502 } as Response);
    await expect(fetchAirQuality(11.111, 77.222)).rejects.toThrow("Air quality fetch failed: 502");

    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce({ ok: false, status: 504 } as Response);
    await expect(fetchWeather(11.111, 77.222)).rejects.toThrow("Weather fetch failed: 504");
  });

  it("resolves coordinate queries via explicit label, reverse geocode, or coordinate fallback", async () => {
    const labeled = await resolveIndianLocation({ lat: 19.07, lon: 72.87, city: "Mumbai, Maharashtra" });
    expect(labeled?.name).toBe("Mumbai");
    expect(labeled?.state).toBe("Maharashtra");

    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce({
      ok: true,
      json: async () => ({ city: "Pune", principalSubdivision: "Maharashtra" }),
    } as Response);
    const reverseOk = await resolveIndianLocation({ lat: 18.52, lon: 73.85, city: "Current Location" });
    expect(reverseOk?.displayName).toBe("Pune, Maharashtra");

    vi.spyOn(globalThis, "fetch").mockRejectedValueOnce(new Error("timeout"));
    const reverseFail = await resolveIndianLocation({ lat: 15.123, lon: 74.456 });
    expect(reverseFail?.name).toBe("Current Location");
    expect(reverseFail?.displayName).toBe("15.123, 74.456");

    expect(await resolveIndianLocation({})).toBeNull();
    const stateLoc = await resolveIndianLocation({ city: "Kerala" });
    expect(stateLoc?.name).toBe("Kochi");
  });

  it("expires cached telemetry entries once 10-minute TTL elapses", async () => {
    vi.useFakeTimers();
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      json: async () => ({
        current: { pm2_5: 50 },
        hourly: { time: ["2026-11-27T10:00"], pm2_5: [50] },
      }),
    } as Response);

    await fetchAirQuality(12.345, 76.543);
    expect(fetchMock).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(11 * 60 * 1000);
    await fetchAirQuality(12.345, 76.543);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});
