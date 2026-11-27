import { NextRequest, NextResponse } from "next/server";
import { geocodeCity } from "@/lib/aqi/providers/openMeteo";
import { GeocodeSuggestSchema } from "@/lib/validation";
import { createRateLimiter, getClientIP } from "@/lib/rateLimit";
import { enforceRateLimit } from "@/lib/apiHelpers";

const checkRateLimit = createRateLimiter(30, 60_000);

/**
 * Autocomplete endpoint resolving partial Indian city and state queries
 * against canonical Indian capitals and Open-Meteo Geocoding API (`countryCode=IN`).
 */
export async function GET(req: NextRequest): Promise<NextResponse> {
  const limited = enforceRateLimit(req, checkRateLimit, getClientIP);
  if (limited) return limited;

  const parsed = GeocodeSuggestSchema.safeParse({
    q: req.nextUrl.searchParams.get("q") || "",
  });
  if (!parsed.success) {
    return NextResponse.json({ results: [] }, { status: 200 });
  }

  try {
    const results = await geocodeCity(parsed.data.q);
    return NextResponse.json(
      { results },
      {
        status: 200,
        headers: {
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=300",
        },
      }
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Geocoding error";
    console.error("[geocode] Error:", message);
    return NextResponse.json({ results: [], error: message }, { status: 502 });
  }
}
