"use client";

import { useState, useCallback } from "react";
import type { AIPlan, CPCBIndex, DiurnalWindow, AQResponse, ImpactMetrics, PersonaConfig } from "@/lib/types";

export interface PlanResult {
  plan: AIPlan;
  aqData: AQResponse;
  naqi: CPCBIndex;
  windows: DiurnalWindow[];
  impact: ImpactMetrics;
}

export interface UsePlanReturn {
  result: PlanResult | null;
  loading: boolean;
  error: string | null;
  generatePlan: (city: string, persona: PersonaConfig, lat?: number, lon?: number) => Promise<PlanResult | null>;
}

/**
 * React hook invoking `POST /api/plan` to compute deterministic CPCB/GHG metrics and
 * Gemini-personalized routines for a given city and household profile.
 */
export function usePlan(): UsePlanReturn {
  const [result, setResult] = useState<PlanResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generatePlan = useCallback(
    async (city: string, persona: PersonaConfig, lat?: number, lon?: number): Promise<PlanResult | null> => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/plan", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ city, persona, lat, lon }),
        });
        const json = (await res.json()) as PlanResult & { error?: string };
        if (!res.ok) throw new Error(json.error || `HTTP ${res.status}`);
        const planResult = json as PlanResult;
        setResult(planResult);
        return planResult;
      } catch (e: unknown) {
        setError(e instanceof Error ? e.message : "Failed to generate plan");
        return null;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return { result, loading, error, generatePlan };
}
