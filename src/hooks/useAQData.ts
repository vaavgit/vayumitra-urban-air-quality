"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import type { CPCBIndex, DiurnalWindow, AQResponse } from "@/lib/types";

const AUTO_REFRESH_INTERVAL_MS = 10 * 60 * 1000;

export interface AQResult {
  aqData: AQResponse;
  naqi: CPCBIndex;
  diurnalWindows: DiurnalWindow[];
}

export interface UseAQDataReturn {
  data: AQResult | null;
  loading: boolean;
  error: string | null;
  fetchByCity: (city: string) => Promise<void>;
  fetchByLocation: (lat: number, lon: number, label?: string) => Promise<void>;
  setExternalData: (result: AQResult) => void;
  refresh: () => void;
}

function isAbortError(err: unknown): boolean {
  return typeof err === "object" && err !== null && "name" in err && err.name === "AbortError";
}

/**
 * React hook managing live CPCB air-quality telemetry queries, cancellation of superseded
 * in-flight requests, and 10-minute background auto-refresh.
 */
export function useAQData(): UseAQDataReturn {
  const [data, setData] = useState<AQResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const lastQueryRef = useRef<(() => Promise<void>) | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const fetchData = useCallback(async (url: string) => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError(null);
    try {
      const res = await fetch(url, { signal: controller.signal });
      const json = (await res.json()) as AQResult & { error?: string };
      if (!res.ok) throw new Error(json.error || `HTTP ${res.status}`);
      setData(json as AQResult);
    } catch (e: unknown) {
      if (isAbortError(e)) return;
      setError(e instanceof Error ? e.message : "Failed to fetch AQ data");
    } finally {
      if (abortRef.current === controller) {
        setLoading(false);
      }
    }
  }, []);

  const fetchByCity = useCallback(
    async (city: string) => {
      const fn = () => fetchData(`/api/air-quality?city=${encodeURIComponent(city)}`);
      lastQueryRef.current = fn;
      await fn();
    },
    [fetchData]
  );

  const fetchByLocation = useCallback(
    async (lat: number, lon: number, label?: string) => {
      const cityParam = label ? `&city=${encodeURIComponent(label)}` : "";
      const fn = () => fetchData(`/api/air-quality?lat=${lat}&lon=${lon}${cityParam}`);
      lastQueryRef.current = fn;
      await fn();
    },
    [fetchData]
  );

  const setExternalData = useCallback(
    (result: AQResult) => {
      setData(result);
      setError(null);
      lastQueryRef.current = () =>
        fetchData(`/api/air-quality?city=${encodeURIComponent(result.aqData.location.name)}`);
    },
    [fetchData]
  );

  const refresh = useCallback(() => {
    if (lastQueryRef.current) void lastQueryRef.current();
  }, []);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      if (lastQueryRef.current) void lastQueryRef.current();
    }, AUTO_REFRESH_INTERVAL_MS);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      abortRef.current?.abort();
    };
  }, []);

  return { data, loading, error, fetchByCity, fetchByLocation, setExternalData, refresh };
}
