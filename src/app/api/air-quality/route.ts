import { NextRequest, NextResponse } from "next/server";
import { resolveIndianLocation, fetchFullAQData } from "@/lib/aqi/providers/openMeteo";
import { calculateCPCBNAQI } from "@/lib/aqi/cpcbNaqi";
import { findDiurnalWindows } from "@/lib/aqi/diurnalWindow";
import { CityQuerySchema } from "@/lib/validation";
import { createRateLimiter, getClientIP } from "@/lib/rateLimit";
import { enforceRateLimit } from "@/lib/apiHelpers";

const checkRateLimit = createRateLimiter(20, 60_000);

/**
 * Retrieves real-time CPCB National AQI, pollutant concentrations, weather telemetry,
 * and upcoming 48-hour clean diurnal windows for an Indian city or coordinate pair.
 */
export async function GET(req: NextRequest): Promise<NextResponse> {
  const limited = enforceRateLimit(
    req,
    checkRateLimit,
    getClientIP,
    "Rate limit exceeded. Please wait 1 minute."
  );
  if (limited) return limited;

  const { searchParams } = req.nextUrl;
  const rawQuery = {
    city: searchParams.get("city") || undefined,
    lat: searchParams.get("lat") || undefined,
    lon: searchParams.get("lon") || undefined,
  };

  const parsed = CityQuerySchema.safeParse(rawQuery);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid query", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  try {
    const location = await resolveIndianLocation(parsed.data);
    if (!location) {
      return NextResponse.json(
        { error: "City not found in India. Try another spelling or nearby major city." },
        { status: 404 }
      );
    }

    const aqData = await fetchFullAQData(location.latitude, location.longitude, location);
    const naqi = calculateCPCBNAQI({
      pm2_5: aqData.current.pm2_5,
      pm10: aqData.current.pm10,
      no2: aqData.current.nitrogen_dioxide,
      so2: aqData.current.sulphur_dioxide,
      o3: aqData.current.ozone,
      co: aqData.current.carbon_monoxide,
    });
    const diurnalWindows = findDiurnalWindows(aqData.hourly);

    return NextResponse.json(
      { aqData, naqi, diurnalWindows },
      {
        status: 200,
        headers: {
          "Cache-Control": "public, s-maxage=600, stale-while-revalidate=60",
        },
      }
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to fetch air quality data";
    console.error("[air-quality] Error:", message);
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
