import type { ReactNode } from "react";

export type RegionBiome =
  | "metro"
  | "himalayan"
  | "coastal"
  | "desert"
  | "riverine"
  | "deccan"
  | "northeast";

export interface LandmarkSpec {
  id: string;
  cityLabel: string;
  monumentName: string;
  tagline: string;
  biome: RegionBiome;
  cityKeywords: string[];
  stateKeywords?: string[];
  renderIconPaths?: () => ReactNode;
  renderBackdropPaths: () => ReactNode;
}

export const ICON_STROKE_PROPS = {
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const BACKDROP_STROKE_PROPS = {
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  vectorEffect: "non-scaling-stroke" as const,
};
