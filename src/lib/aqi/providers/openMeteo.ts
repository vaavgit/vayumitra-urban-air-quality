/**
 * Open-Meteo Data Provider
 * Fetches real-time AQI + Weather data for any Indian city
 * No API key required
 */

import type { GeoLocation, AQResponse, CurrentAQ, HourlyAQ, CurrentWeather } from "../types";

const GEO_BASE = "https://geocoding-api.open-meteo.com/v1";
const AQ_BASE = "https://air-quality-api.open-meteo.com/v1";
const WEATHER_BASE = "https://api.open-meteo.com/v1";
const REVERSE_GEO_BASE = "https://api.bigdatacloud.net/data/reverse-geocode-client";
const FETCH_TIMEOUT_MS = 8000;

interface StateCapitalEntry {
  aliases: string[];
  location: GeoLocation;
}

interface ReverseGeocodePayload {
  city?: string;
  locality?: string;
  principalSubdivision?: string;
}

interface GeocodeApiItem {
  name?: string;
  admin1?: string;
  country_code?: string;
  latitude?: number;
  longitude?: number;
}

interface GeocodeApiPayload {
  results?: GeocodeApiItem[];
}

interface AirQualityApiPayload {
  current?: {
    pm2_5?: number;
    pm10?: number;
    nitrogen_dioxide?: number;
    sulphur_dioxide?: number;
    ozone?: number;
    carbon_monoxide?: number;
    us_aqi?: number;
    european_aqi?: number;
    time?: string;
  };
  hourly?: {
    time?: string[];
    pm2_5?: number[];
    pm10?: number[];
    us_aqi?: number[];
    nitrogen_dioxide?: number[];
    ozone?: number[];
  };
}

interface WeatherApiPayload {
  current?: {
    temperature_2m?: number;
    relative_humidity_2m?: number;
    wind_speed_10m?: number;
    wind_direction_10m?: number;
    precipitation?: number;
    time?: string;
  };
  hourly?: {
    wind_speed_10m?: number[];
  };
}

/**
 * Canonical Indian States & Union Territories -> Capital/Anchor City coordinates.
 * Ensures searching a state name (e.g. "Himachal Pradesh", "Kerala", "Goa", "Sikkim")
 * never returns empty or matches tiny homonym villages in unrelated states.
 */
const INDIAN_STATE_CAPITALS: StateCapitalEntry[] = [
  { aliases: ["himachal pradesh", "himachal", "hp"], location: { name: "Shimla", displayName: "Shimla, Himachal Pradesh", latitude: 31.1044, longitude: 77.1734, state: "Himachal Pradesh", country: "India" } },
  { aliases: ["uttarakhand", "uttaranchal"], location: { name: "Dehradun", displayName: "Dehradun, Uttarakhand", latitude: 30.3165, longitude: 78.0322, state: "Uttarakhand", country: "India" } },
  { aliases: ["jammu and kashmir", "jammu & kashmir", "kashmir", "j&k"], location: { name: "Srinagar", displayName: "Srinagar, Jammu and Kashmir", latitude: 34.0837, longitude: 74.7973, state: "Jammu and Kashmir", country: "India" } },
  { aliases: ["ladakh"], location: { name: "Leh", displayName: "Leh, Ladakh", latitude: 34.1526, longitude: 77.5771, state: "Ladakh", country: "India" } },
  { aliases: ["punjab"], location: { name: "Amritsar", displayName: "Amritsar, Punjab", latitude: 31.634, longitude: 74.8723, state: "Punjab", country: "India" } },
  { aliases: ["haryana"], location: { name: "Gurugram", displayName: "Gurugram, Haryana", latitude: 28.4595, longitude: 77.0266, state: "Haryana", country: "India" } },
  { aliases: ["delhi", "new delhi", "delhi ncr", "nct of delhi"], location: { name: "Delhi", displayName: "Delhi, National Capital Territory of Delhi", latitude: 28.6519, longitude: 77.2315, state: "National Capital Territory of Delhi", country: "India" } },
  { aliases: ["uttar pradesh", "up"], location: { name: "Lucknow", displayName: "Lucknow, Uttar Pradesh", latitude: 26.8467, longitude: 80.9462, state: "Uttar Pradesh", country: "India" } },
  { aliases: ["rajasthan"], location: { name: "Jaipur", displayName: "Jaipur, Rajasthan", latitude: 26.9124, longitude: 75.7873, state: "Rajasthan", country: "India" } },
  { aliases: ["gujarat"], location: { name: "Ahmedabad", displayName: "Ahmedabad, Gujarat", latitude: 23.0225, longitude: 72.5714, state: "Gujarat", country: "India" } },
  { aliases: ["maharashtra"], location: { name: "Mumbai", displayName: "Mumbai, Maharashtra", latitude: 19.076, longitude: 72.8777, state: "Maharashtra", country: "India" } },
  { aliases: ["goa"], location: { name: "Panaji", displayName: "Panaji, Goa", latitude: 15.4909, longitude: 73.8278, state: "Goa", country: "India" } },
  { aliases: ["madhya pradesh", "mp"], location: { name: "Bhopal", displayName: "Bhopal, Madhya Pradesh", latitude: 23.2599, longitude: 77.4126, state: "Madhya Pradesh", country: "India" } },
  { aliases: ["chhattisgarh"], location: { name: "Raipur", displayName: "Raipur, Chhattisgarh", latitude: 21.2514, longitude: 81.6296, state: "Chhattisgarh", country: "India" } },
  { aliases: ["bihar"], location: { name: "Patna", displayName: "Patna, Bihar", latitude: 25.5941, longitude: 85.1376, state: "Bihar", country: "India" } },
  { aliases: ["jharkhand"], location: { name: "Ranchi", displayName: "Ranchi, Jharkhand", latitude: 23.3441, longitude: 85.3096, state: "Jharkhand", country: "India" } },
  { aliases: ["west bengal", "bengal"], location: { name: "Kolkata", displayName: "Kolkata, West Bengal", latitude: 22.5726, longitude: 88.3639, state: "West Bengal", country: "India" } },
  { aliases: ["odisha", "orissa"], location: { name: "Bhubaneswar", displayName: "Bhubaneswar, Odisha", latitude: 20.2961, longitude: 85.8245, state: "Odisha", country: "India" } },
  { aliases: ["sikkim"], location: { name: "Gangtok", displayName: "Gangtok, Sikkim", latitude: 27.3389, longitude: 88.6065, state: "Sikkim", country: "India" } },
  { aliases: ["assam"], location: { name: "Guwahati", displayName: "Guwahati, Assam", latitude: 26.1445, longitude: 91.7362, state: "Assam", country: "India" } },
  { aliases: ["meghalaya"], location: { name: "Shillong", displayName: "Shillong, Meghalaya", latitude: 25.5788, longitude: 91.8933, state: "Meghalaya", country: "India" } },
  { aliases: ["arunachal pradesh", "arunachal"], location: { name: "Itanagar", displayName: "Itanagar, Arunachal Pradesh", latitude: 27.0844, longitude: 93.6053, state: "Arunachal Pradesh", country: "India" } },
  { aliases: ["nagaland"], location: { name: "Kohima", displayName: "Kohima, Nagaland", latitude: 25.6751, longitude: 94.1086, state: "Nagaland", country: "India" } },
  { aliases: ["manipur"], location: { name: "Imphal", displayName: "Imphal, Manipur", latitude: 24.817, longitude: 93.9368, state: "Manipur", country: "India" } },
  { aliases: ["mizoram"], location: { name: "Aizawl", displayName: "Aizawl, Mizoram", latitude: 23.7271, longitude: 92.7176, state: "Mizoram", country: "India" } },
  { aliases: ["tripura"], location: { name: "Agartala", displayName: "Agartala, Tripura", latitude: 23.8315, longitude: 91.2868, state: "Tripura", country: "India" } },
  { aliases: ["karnataka"], location: { name: "Bengaluru", displayName: "Bengaluru, Karnataka", latitude: 12.9716, longitude: 77.5946, state: "Karnataka", country: "India" } },
  { aliases: ["telangana"], location: { name: "Hyderabad", displayName: "Hyderabad, Telangana", latitude: 17.385, longitude: 78.4867, state: "Telangana", country: "India" } },
  { aliases: ["andhra pradesh", "andhra"], location: { name: "Visakhapatnam", displayName: "Visakhapatnam, Andhra Pradesh", latitude: 17.6868, longitude: 83.2185, state: "Andhra Pradesh", country: "India" } },
  { aliases: ["tamil nadu", "tamilnadu"], location: { name: "Chennai", displayName: "Chennai, Tamil Nadu", latitude: 13.0827, longitude: 80.2707, state: "Tamil Nadu", country: "India" } },
  { aliases: ["kerala"], location: { name: "Kochi", displayName: "Kochi, Kerala", latitude: 9.9312, longitude: 76.2673, state: "Kerala", country: "India" } },
  { aliases: ["puducherry", "pondicherry"], location: { name: "Puducherry", displayName: "Puducherry, Puducherry", latitude: 11.9416, longitude: 79.8083, state: "Puducherry", country: "India" } },
  { aliases: ["andaman and nicobar", "andaman & nicobar", "andaman"], location: { name: "Port Blair", displayName: "Port Blair, Andaman and Nicobar Islands", latitude: 11.6234, longitude: 92.7265, state: "Andaman and Nicobar Islands", country: "India" } },
  { aliases: ["lakshadweep"], location: { name: "Kavaratti", displayName: "Kavaratti, Lakshadweep", latitude: 10.5593, longitude: 72.6358, state: "Lakshadweep", country: "India" } },
  { aliases: ["dadra and nagar haveli", "daman and diu", "dadra and nagar haveli and daman and diu", "daman", "diu"], location: { name: "Daman", displayName: "Daman, Dadra and Nagar Haveli and Daman and Diu", latitude: 20.3974, longitude: 72.8328, state: "Dadra and Nagar Haveli and Daman and Diu", country: "India" } },
];

/**
 * Matches direct Indian state or union territory names/abbreviations to their canonical anchor city.
 */
export function matchIndianStateQuery(query: string): GeoLocation | null {
  const normalized = query.toLowerCase().replace(/\s+/g, " ").trim();
  for (const entry of INDIAN_STATE_CAPITALS) {
    if (entry.aliases.includes(normalized)) {
      return entry.location;
    }
  }
  return null;
}

async function reverseGeocodeIndia(lat: number, lon: number): Promise<{ name?: string; state?: string } | null> {
  try {
    const url = `${REVERSE_GEO_BASE}?latitude=${lat}&longitude=${lon}&localityLanguage=en`;
    const res = await fetch(url, { signal: AbortSignal.timeout(2000) });
    if (!res.ok) return null;
    const json = (await res.json()) as ReverseGeocodePayload;
    const city = String(json.city || json.locality || "").trim();
    const state = String(json.principalSubdivision || "").trim();
    if (!city && !state) return null;
    return { name: city || undefined, state: state || undefined };
  } catch {
    return null;
  }
}

interface CacheEntry<T> {
  data: T;
  expiresAt: number;
}

const cache = new Map<string, CacheEntry<unknown>>();
const CACHE_TTL_MS = 10 * 60 * 1000;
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

/**
 * Queries Indian locations from canonical state capitals and Open-Meteo Geocoding API (`countryCode=IN`).
 */
export async function geocodeCity(cityName: string): Promise<GeoLocation[]> {
  const cacheKey = `geo:${cityName.toLowerCase().trim()}`;
  const cached = cacheGet<GeoLocation[]>(cacheKey);
  if (cached) return cached;

  const exactStateMatch = matchIndianStateQuery(cityName);
  const url = `${GEO_BASE}/search?name=${encodeURIComponent(cityName)}&countryCode=IN&count=5&language=en&format=json`;
  const res = await fetch(url, {
    next: { revalidate: 3600 },
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });
  if (!res.ok) {
    if (exactStateMatch) return [exactStateMatch];
    throw new Error(`Geocoding failed: ${res.status}`);
  }

  const json = (await res.json()) as GeocodeApiPayload;
  const apiResults: GeoLocation[] = (json.results || []).map((r) => ({
    name: String(r.name ?? ""),
    displayName: `${r.name ?? ""}, ${r.admin1 || r.country_code || "India"}`,
    latitude: Number(r.latitude ?? 0),
    longitude: Number(r.longitude ?? 0),
    state: String(r.admin1 || ""),
    country: "India",
  }));

  const norm = cityName.toLowerCase().trim();
  const stateMatches = exactStateMatch
    ? [exactStateMatch]
    : norm.length >= 3
      ? INDIAN_STATE_CAPITALS.filter((e) =>
          e.aliases.some((a) => a.length >= 4 && a.startsWith(norm))
        ).map((e) => e.location)
      : [];

  const merged: GeoLocation[] = [...stateMatches];
  for (const r of apiResults) {
    if (!merged.some((m) => m.name.toLowerCase() === r.name.toLowerCase() && m.state === r.state)) {
      merged.push(r);
    }
  }

  cacheSet(cacheKey, merged);
  return merged;
}

/**
 * Fetches current and 48-hour hourly air quality concentrations (`Asia/Kolkata`) from Open-Meteo.
 */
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

  const json = (await res.json()) as AirQualityApiPayload;
  const c = json.current ?? {};
  const h = json.hourly ?? {};

  const result = {
    current: {
      pm2_5: c.pm2_5 ?? 0,
      pm10: c.pm10 ?? 0,
      nitrogen_dioxide: c.nitrogen_dioxide ?? 0,
      sulphur_dioxide: c.sulphur_dioxide ?? 0,
      ozone: c.ozone ?? 0,
      carbon_monoxide: (c.carbon_monoxide ?? 0) / 1000,
      us_aqi: c.us_aqi ?? 0,
      european_aqi: c.european_aqi ?? 0,
      time: c.time ?? "",
    } as CurrentAQ,
    hourly: {
      time: h.time ?? [],
      pm2_5: h.pm2_5 ?? [],
      pm10: h.pm10 ?? [],
      us_aqi: h.us_aqi ?? [],
      nitrogen_dioxide: h.nitrogen_dioxide ?? [],
      ozone: h.ozone ?? [],
    } as HourlyAQ,
  };

  cacheSet(cacheKey, result);
  return result;
}

/**
 * Fetches current weather metrics and 48-hour wind speeds (`Asia/Kolkata`) from Open-Meteo.
 */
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

  const json = (await res.json()) as WeatherApiPayload;
  const c = json.current ?? {};

  const result = {
    current: {
      temperature_2m: c.temperature_2m ?? 0,
      relative_humidity_2m: c.relative_humidity_2m ?? 0,
      wind_speed_10m: c.wind_speed_10m ?? 0,
      wind_direction_10m: c.wind_direction_10m ?? 0,
      precipitation: c.precipitation ?? 0,
      time: c.time ?? "",
    },
    hourlyWind: json.hourly?.wind_speed_10m ?? [],
  };

  cacheSet(cacheKey, result);
  return result;
}

/**
 * Resolves either city/state text queries or raw coordinates into a canonical `GeoLocation` object.
 */
export async function resolveIndianLocation(params: {
  city?: string;
  lat?: number;
  lon?: number;
}): Promise<GeoLocation | null> {
  if (params.lat !== undefined && params.lon !== undefined) {
    const label = params.city?.trim();
    if (label && label.toLowerCase() !== "current location") {
      const parts = label.split(",");
      return {
        name: parts[0]?.trim() || label,
        displayName: label,
        state: parts.slice(1).join(",").trim() || undefined,
        latitude: params.lat,
        longitude: params.lon,
        country: "India",
      };
    }

    const rev = await reverseGeocodeIndia(params.lat, params.lon);
    if (rev?.name || rev?.state) {
      const name = rev.name || rev.state || "Current Location";
      const displayName =
        rev.name && rev.state && rev.name !== rev.state
          ? `${rev.name}, ${rev.state}`
          : name;
      return {
        name,
        displayName,
        state: rev.state,
        latitude: params.lat,
        longitude: params.lon,
        country: "India",
      };
    }

    return {
      name: "Current Location",
      displayName: `${params.lat.toFixed(3)}, ${params.lon.toFixed(3)}`,
      latitude: params.lat,
      longitude: params.lon,
      country: "India",
    };
  }
  if (!params.city) return null;
  const exactState = matchIndianStateQuery(params.city);
  if (exactState) return exactState;
  const results = await geocodeCity(params.city);
  return results[0] ?? null;
}

/**
 * Fetches live Open-Meteo air quality and weather telemetry in parallel and attaches IST timestamp.
 */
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
