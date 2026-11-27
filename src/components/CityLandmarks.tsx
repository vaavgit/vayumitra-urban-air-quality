"use client";

import { memo } from "react";
import {
  CITY_LANDMARKS,
  QUICK_CITY_ORDER,
  resolveCityLandmark,
  type LandmarkSpec,
  type RegionBiome,
} from "@/lib/landmarks/resolver";

export { CITY_LANDMARKS, QUICK_CITY_ORDER, resolveCityLandmark };
export type { LandmarkSpec, RegionBiome };

/**
 * Renders crisp selector icon SVG for any Indian city/state monument.
 */
export const LandmarkIcon = memo(function LandmarkIcon({
  city,
  stateName,
  stroke = "currentColor",
  strokeWidth = 1.45,
  className = "w-full h-full",
}: {
  city: string;
  stateName?: string;
  stroke?: string;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = resolveCityLandmark(city, stateName);
  return (
    <svg viewBox="0 0 160 112" fill="none" stroke={stroke} strokeWidth={strokeWidth} className={className} aria-hidden="true">
      {spec.renderIconPaths ? (
        spec.renderIconPaths()
      ) : (
        <g transform="translate(8, -2) scale(0.45, 0.39)">{spec.renderBackdropPaths()}</g>
      )}
    </svg>
  );
});

/**
 * Renders full fine-line architectural backdrop illustration for the active city/state.
 */
export const MonumentBackdrop = memo(function MonumentBackdrop({
  city,
  stateName,
  stroke = "currentColor",
  strokeWidth = 1.45,
  className = "w-full h-full",
}: {
  city: string;
  stateName?: string;
  stroke?: string;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = resolveCityLandmark(city, stateName);
  return (
    <svg viewBox="0 0 320 280" fill="none" stroke={stroke} strokeWidth={strokeWidth} className={className} aria-hidden="true">
      {spec.renderBackdropPaths()}
    </svg>
  );
});
