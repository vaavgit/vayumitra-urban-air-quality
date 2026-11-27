/**
 * Open-Meteo Data Provider
 * Fetches real-time AQI + Weather data for any Indian city
 * No API key required
 */

import type { GeoLocation, AQResponse, CurrentAQ, HourlyAQ, CurrentWeather } from "../types";

const GEO_BASE = "https://geocoding-api.open-meteo.com/v1";
const AQ_BASE = "https://air-quality-api.open-meteo.com/v1";
const WEATHER_BASE = "https://api.open-meteo.com/v1";
const FETCH_TIMEOUT_MS = 8000;

interface CacheEntry<T> {
  data: T;
  expiresAt: number;
}

const cache = new Map<string, CacheEntry<unknown>>();
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes
const MAX_CACHE_ENTRIES = 500;

function cacheGet<T>(key: string): T | null {
  const entry = cache.get(key) as CacheEntry<T> | undefined;
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    cache.delete(key);
    return null;
  }
  return entry.data;
}

function cacheSet<T>(key: string, data: T): void {
  const now = Date.now();
  if (cache.size >= MAX_CACHE_ENTRIES) {
    for (const [k, v] of cache) {
      if (now > v.expiresAt) cache.delete(k);
    }
    if (cache.size >= MAX_CACHE_ENTRIES) {
      const oldest = cache.keys().next().value;
      if (oldest) cache.delete(oldest);
    }
  }
  cache.set(key, { data, expiresAt: now + CACHE_TTL_MS });
}

export async function geocodeCity(cityName: string): Promise<GeoLocation[]> {
  const cacheKey = `geo:${cityName.toLowerCase().trim()}`;
  const cached = cacheGet<GeoLocation[]>(cacheKey);
  if (cached) return cached;

  const url = `${GEO_BASE}/search?name=${encodeURIComponent(cityName)}&countryCode=IN&count=5&language=en&format=json`;
  const res = await fetch(url, {
    next: { revalidate: 3600 },
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`Geocoding failed: ${res.status}`);

  const json = await res.json();
  const results: GeoLocation[] = (json.results || []).map((r: Record<string, unknown>) => ({
    name: String(r.name),
    displayName: `${r.name}, ${r.admin1 || r.country_code}`,
    latitude: Number(r.latitude),
    longitude: Number(r.longitude),
    state: String(r.admin1 || ""),
    country: "India",
  }));

  cacheSet(cacheKey, results);
  return results;
}

export async function fetchAirQuality(lat: number, lon: number): Promise<{ current: CurrentAQ; hourly: HourlyAQ }> {
  const cacheKey = `aq:${lat.toFixed(3)}:${lon.toFixed(3)}`;
  const cached = cacheGet<{ current: CurrentAQ; hourly: HourlyAQ }>(cacheKey);
  if (cached) return cached;

  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    current: "pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone,dust,aerosol_optical_depth,us_aqi,european_aqi",
    hourly: "pm2_5,pm10,us_aqi,nitrogen_dioxide,ozone",
    timezone: "Asia/Kolkata",
    forecast_days: "2",
  });

  const url = `${AQ_BASE}/air-quality?${params}`;
  const res = await fetch(url, {
    next: { revalidate: 600 },
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`Air quality fetch failed: ${res.status}`);

  const json = await res.json();
  const c = json.current;

  const result = {
    current: {
      pm2_5: c.pm2_5 ?? 0,
      pm10: c.pm10 ?? 0,
      nitrogen_dioxide: c.nitrogen_dioxide ?? 0,
      sulphur_dioxide: c.sulphur_dioxide ?? 0,
      ozone: c.ozone ?? 0,
      carbon_monoxide: (c.carbon_monoxide ?? 0) / 1000, // convert µg to mg/m³
      us_aqi: c.us_aqi ?? 0,
      european_aqi: c.european_aqi ?? 0,
      time: c.time,
    } as CurrentAQ,
    hourly: {
      time: json.hourly.time ?? [],
      pm2_5: json.hourly.pm2_5 ?? [],
      pm10: json.hourly.pm10 ?? [],
      us_aqi: json.hourly.us_aqi ?? [],
      nitrogen_dioxide: json.hourly.nitrogen_dioxide ?? [],
      ozone: json.hourly.ozone ?? [],
    } as HourlyAQ,
  };

  cacheSet(cacheKey, result);
  return result;
}

export async function fetchWeather(
  lat: number,
  lon: number
): Promise<{ current: CurrentWeather; hourlyWind: number[] }> {
  const cacheKey = `wx:${lat.toFixed(3)}:${lon.toFixed(3)}`;
  const cached = cacheGet<{ current: CurrentWeather; hourlyWind: number[] }>(cacheKey);
  if (cached) return cached;

  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    current: "temperature_2m,relative_humidity_2m,wind_speed_10m,wind_direction_10m,precipitation",
    hourly: "wind_speed_10m",
    timezone: "Asia/Kolkata",
    forecast_days: "2",
  });

  const url = `${WEATHER_BASE}/forecast?${params}`;
  const res = await fetch(url, {
    next: { revalidate: 600 },
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`Weather fetch failed: ${res.status}`);

  const json = await res.json();
  const c = json.current;

  const result = {
    current: {
      temperature_2m: c.temperature_2m ?? 0,
      relative_humidity_2m: c.relative_humidity_2m ?? 0,
      wind_speed_10m: c.wind_speed_10m ?? 0,
      wind_direction_10m: c.wind_direction_10m ?? 0,
      precipitation: c.precipitation ?? 0,
      time: c.time,
    },
    hourlyWind: (json.hourly?.wind_speed_10m as number[] | undefined) ?? [],
  };

  cacheSet(cacheKey, result);
  return result;
}

/** Resolves either city name or coordinates to a GeoLocation object. */
export async function resolveIndianLocation(params: {
  city?: string;
  lat?: number;
  lon?: number;
}): Promise<GeoLocation | null> {
  if (params.lat !== undefined && params.lon !== undefined) {
    return {
      name: params.city || "Current Location",
      displayName: params.city || `${params.lat.toFixed(3)}, ${params.lon.toFixed(3)}`,
      latitude: params.lat,
      longitude: params.lon,
      country: "India",
    };
  }
  if (!params.city) return null;
  const results = await geocodeCity(params.city);
  return results[0] ?? null;
}

export async function fetchFullAQData(lat: number, lon: number, location: GeoLocation): Promise<AQResponse> {
  const [aqData, wxData] = await Promise.all([
    fetchAirQuality(lat, lon),
    fetchWeather(lat, lon),
  ]);

  const nowIST = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

  return {
    location,
    current: aqData.current,
    hourly: {
      ...aqData.hourly,
      wind_speed_10m: wxData.hourlyWind,
    },
    weather: wxData.current,
    source: "Open-Meteo",
    fetchedAt: nowIST,
  };
}
