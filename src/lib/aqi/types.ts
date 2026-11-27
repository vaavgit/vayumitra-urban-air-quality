// AQI Data Types for VayuMitra

export interface GeoLocation {
  name: string;
  displayName: string;
  latitude: number;
  longitude: number;
  state?: string;
  country: string;
}

export interface CurrentAQ {
  pm2_5: number;
  pm10: number;
  nitrogen_dioxide: number;
  sulphur_dioxide: number;
  ozone: number;
  carbon_monoxide: number;
  us_aqi: number;
  european_aqi: number;
  time: string; // ISO string (Asia/Kolkata)
}

export interface HourlyAQ {
  time: string[]; // ISO strings (Asia/Kolkata)
  pm2_5: number[];
  pm10: number[];
  us_aqi: number[];
  nitrogen_dioxide: number[];
  ozone: number[];
  wind_speed_10m?: number[];
}

export interface CurrentWeather {
  temperature_2m: number;
  relative_humidity_2m: number;
  wind_speed_10m: number;
  wind_direction_10m: number;
  precipitation: number;
  time: string;
}

export interface AQResponse {
  location: GeoLocation;
  current: CurrentAQ;
  hourly: HourlyAQ;
  weather: CurrentWeather;
  source: "Open-Meteo";
  fetchedAt: string; // IST formatted timestamp
}

export type CPCBCategory =
  | "Good"
  | "Satisfactory"
  | "Moderate"
  | "Poor"
  | "Very Poor"
  | "Severe";

export interface CPCBIndex {
  aqi: number;
  category: CPCBCategory;
  color: string; // hex
  dominantPollutant: string;
  subIndices: Record<string, number>;
  healthMessage: string;
}

export interface DiurnalWindow {
  startHour: number; // 0-23 IST
  endHour: number; // 0-23 IST
  dayLabel?: string; // Today / Tomorrow / date
  startIndex?: number;
  endIndex?: number;
  startIST: string;
  endIST: string;
  avgPM25: number;
  avgWindSpeed: number;
  quality: "Good" | "Fair" | "Poor";
  label: string;
}

export type Persona = "commuter" | "family" | "senior" | "community";

export type CommuteMode =
  | "car"
  | "two_wheeler"
  | "metro"
  | "bus"
  | "walk"
  | "cycle"
  | "none";

export interface PersonaConfig {
  type: Persona;
  commuteMode?: CommuteMode;
  commuteDistanceKm?: number;
  hasYoungChildren?: boolean;
  hasSeniorMember?: boolean;
  hasAsthmaticMember?: boolean;
  homeSizeSqft?: number;
  hasAirPurifier?: boolean;
  roomCount?: number;
}

export interface ImpactMetrics {
  co2eAvoidedKgPerDay: number;
  pm25ExposureReductionPercent: number;
  pm25SavedUgPerDay: number;
  cadrRequiredCfm: number;
  treeEquivalent: number;
  recommendedMode: string;
}

export interface AIPlan {
  morningRoutine: RoutineCard;
  afternoonRoutine: RoutineCard;
  eveningRoutine: RoutineCard;
  iaqHacks: IAQHack[];
  commuteAlternative: CommuteAlternative;
  summary: string;
  confidence: "ai" | "deterministic";
}

export interface RoutineCard {
  timeRange: string;
  recommended: string[];
  avoid: string[];
  timing: string;
  co2eImpact: string;
  pm25Impact: string;
}

export interface IAQHack {
  title: string;
  description: string;
  costTier: "Free" | "DIY" | "Appliance";
  impact: "High" | "Medium" | "Low";
  priority: number;
}

export interface CommuteAlternative {
  current: string;
  recommended: string;
  co2eSavedKgPerDay: number;
  pm25ReductionPercent: number;
  treeEquivalent: number;
  justification: string;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}
