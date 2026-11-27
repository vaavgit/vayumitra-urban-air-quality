import { NORTH_HIMALAYAN_LANDMARKS } from "./northAndHimalayas";
import { WEST_CENTRAL_LANDMARKS } from "./westAndCentral";
import { EAST_NORTHEAST_LANDMARKS } from "./eastAndNortheast";
import { SOUTH_ISLAND_LANDMARKS } from "./southAndIslands";
import type { LandmarkSpec, RegionBiome } from "./types";

export type { LandmarkSpec, RegionBiome };

/**
 * Combined Indian monument and regional biome catalog covering all 28 States,
 * 8 Union Territories, and major cities.
 */
export const CITY_LANDMARKS: Record<string, LandmarkSpec> = {
  ...NORTH_HIMALAYAN_LANDMARKS,
  ...WEST_CENTRAL_LANDMARKS,
  ...EAST_NORTHEAST_LANDMARKS,
  ...SOUTH_ISLAND_LANDMARKS,
};

export const QUICK_CITY_ORDER = [
  "Delhi",
  "Noida",
  "Mumbai",
  "Kolkata",
  "Bengaluru",
  "Patna",
  "Lucknow",
  "Hyderabad",
] as const;

function hasToken(haystack: string, keyword: string): boolean {
  if (!haystack || !keyword) return false;
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(?:^|[^a-z0-9])${escaped}(?:$|[^a-z0-9])`, "i").test(haystack);
}

const ALL_SPECS = Object.values(CITY_LANDMARKS).filter((spec) => spec.id !== "India");

/**
 * Resolves any Indian city or state name to its authentic regional monument and biome.
 * Checks specific city keywords first, then falls back to State/UT keywords.
 */
export function resolveCityLandmark(cityName?: string, stateName?: string): LandmarkSpec {
  const rawCity = (cityName || "").trim();
  const rawState = (stateName || "").trim();
  const commaParts = rawCity.split(",");
  const cityPart = commaParts[0]?.trim() || rawCity;
  const combinedState = [rawState, commaParts.slice(1).join(" ")].filter(Boolean).join(" ").trim();
  const fullText = [rawCity, rawState].filter(Boolean).join(" ").trim();

  if (!fullText) return CITY_LANDMARKS.Delhi;

  for (const spec of ALL_SPECS) {
    if (spec.id === "Udaipur" && hasToken(combinedState, "tripura")) continue;
    if (spec.id === "Raipur" && hasToken(combinedState, "himachal") && hasToken(cityPart, "bilaspur")) continue;

    const sortedKeywords = [...spec.cityKeywords].sort((a, b) => b.length - a.length);
    if (sortedKeywords.some((kw) => hasToken(cityPart, kw))) {
      return spec;
    }
  }

  const stateHaystack = combinedState || fullText;
  for (const spec of ALL_SPECS) {
    const stateList = spec.stateKeywords || [];
    if (stateList.some((kw) => hasToken(stateHaystack, kw))) {
      return spec;
    }
  }

  for (const spec of ALL_SPECS) {
    if (spec.cityKeywords.some((kw) => hasToken(fullText, kw))) {
      return spec;
    }
  }

  return CITY_LANDMARKS.India;
}
