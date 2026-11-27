import type { NextRequest } from "next/server";

interface RateEntry {
  count: number;
  resetAt: number;
}

const MAX_MAP_ENTRIES = 1000;

/**
 * Creates a bounded per-IP in-memory rate limiter for API routes.
 */
export function createRateLimiter(limit: number, windowMs: number = 60_000) {
  const store = new Map<string, RateEntry>();

  return function checkRateLimit(ip: string): boolean {
    const now = Date.now();
    const entry = store.get(ip);

    if (!entry || now > entry.resetAt) {
      // Prune expired entries if map grows large
      if (store.size >= MAX_MAP_ENTRIES) {
        for (const [key, val] of store) {
          if (now > val.resetAt) store.delete(key);
        }
        if (store.size >= MAX_MAP_ENTRIES) {
          const oldestKey = store.keys().next().value;
          if (oldestKey) store.delete(oldestKey);
        }
      }
      store.set(ip, { count: 1, resetAt: now + windowMs });
      return true;
    }

    if (entry.count >= limit) return false;
    entry.count += 1;
    return true;
  };
}

/**
 * Extracts client IP safely from proxy headers.
 */
export function getClientIP(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip")?.trim() ||
    "unknown"
  );
}
