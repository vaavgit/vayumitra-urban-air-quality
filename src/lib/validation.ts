import { z } from "zod";

export const CityQuerySchema = z
  .object({
    city: z.string().min(2).max(100).trim().optional(),
    lat: z.coerce.number().min(-90).max(90).optional(),
    lon: z.coerce.number().min(-180).max(180).optional(),
  })
  .refine(
    (d) => d.city !== undefined || (d.lat !== undefined && d.lon !== undefined),
    { message: "Provide either city name or lat/lon coordinates" }
  );

export const GeocodeSuggestSchema = z.object({
  q: z.string().min(2).max(80).trim(),
});

export const PersonaConfigSchema = z.object({
  type: z.enum(["commuter", "family", "senior", "community"]),
  commuteMode: z
    .enum(["car", "two_wheeler", "metro", "bus", "walk", "cycle", "none"])
    .optional(),
  commuteDistanceKm: z.coerce.number().min(0.5).max(100).optional(),
  hasYoungChildren: z.boolean().optional(),
  hasSeniorMember: z.boolean().optional(),
  hasAsthmaticMember: z.boolean().optional(),
  homeSizeSqft: z.coerce.number().min(100).max(10000).optional(),
  hasAirPurifier: z.boolean().optional(),
  roomCount: z.coerce.number().min(1).max(20).optional(),
});

export const PlanRequestSchema = z.object({
  city: z.string().min(2).max(100).trim(),
  lat: z.coerce.number().min(-90).max(90).optional(),
  lon: z.coerce.number().min(-180).max(180).optional(),
  persona: PersonaConfigSchema,
});

export const ChatRequestSchema = z.object({
  message: z.string().min(1).max(2000).trim(),
  interactionId: z.string().max(200).nullish(),
  context: z.object({
    cityName: z.string().max(120),
    aqi: z.number(),
    category: z.string().max(40),
    dominantPollutant: z.string().max(40),
    pm25: z.number(),
    pm10: z.number(),
    persona: z.string().max(40),
  }),
});

const RoutineCardSchema = z.object({
  timeRange: z.string(),
  recommended: z.array(z.string()).min(1),
  avoid: z.array(z.string()).min(1),
  timing: z.string(),
  co2eImpact: z.string(),
  pm25Impact: z.string(),
});

export const AIPlanResponseSchema = z.object({
  morningRoutine: RoutineCardSchema,
  afternoonRoutine: RoutineCardSchema,
  eveningRoutine: RoutineCardSchema,
  iaqHacks: z
    .array(
      z.object({
        title: z.string(),
        description: z.string(),
        costTier: z.enum(["Free", "DIY", "Appliance"]),
        impact: z.enum(["High", "Medium", "Low"]),
        priority: z.number(),
      })
    )
    .min(1),
  commuteAlternative: z.object({
    current: z.string(),
    recommended: z.string(),
    co2eSavedKgPerDay: z.number(),
    pm25ReductionPercent: z.number(),
    treeEquivalent: z.number(),
    justification: z.string(),
  }),
  summary: z.string(),
});

export type PlanRequest = z.infer<typeof PlanRequestSchema>;
export type ChatRequest = z.infer<typeof ChatRequestSchema>;
