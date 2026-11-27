import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { createRateLimiter, getClientIP } from "@/lib/rateLimit";
import { NextRequest } from "next/server";

describe("createRateLimiter", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("allows requests up to the limit", () => {
    const check = createRateLimiter(3, 60_000);
    expect(check("ip1")).toBe(true);
    expect(check("ip1")).toBe(true);
    expect(check("ip1")).toBe(true);
  });

  it("blocks the request that exceeds the limit", () => {
    const check = createRateLimiter(2, 60_000);
    check("ip2");
    check("ip2");
    expect(check("ip2")).toBe(false);
  });

  it("tracks different IPs independently", () => {
    const check = createRateLimiter(1, 60_000);
    expect(check("ip-a")).toBe(true);
    expect(check("ip-b")).toBe(true);
    // ip-a is now at limit, ip-b can still go
    expect(check("ip-a")).toBe(false);
  });

  it("resets the counter after the window expires", () => {
    const check = createRateLimiter(1, 60_000);
    expect(check("ip3")).toBe(true);
    expect(check("ip3")).toBe(false);
    vi.advanceTimersByTime(61_000);
    expect(check("ip3")).toBe(true);
  });

  it("evicts oldest key when map is full and no entries are expired", () => {
    const check = createRateLimiter(100, 999_999_999);
    // Fill up 1000 unique IPs without advancing time (none expire)
    for (let i = 0; i < 1000; i++) check(`neverexpire-${i}`);
    // Now adding one more should trigger the oldest-key eviction fallback path
    expect(check("overflow-ip")).toBe(true);
  });
});

describe("getClientIP", () => {
  it("extracts first IP from x-forwarded-for header", () => {
    const req = new NextRequest("http://localhost/api/test", {
      headers: { "x-forwarded-for": "1.2.3.4, 5.6.7.8" },
    });
    expect(getClientIP(req)).toBe("1.2.3.4");
  });

  it("falls back to x-real-ip header", () => {
    const req = new NextRequest("http://localhost/api/test", {
      headers: { "x-real-ip": "9.10.11.12" },
    });
    expect(getClientIP(req)).toBe("9.10.11.12");
  });

  it("returns 'unknown' when no IP headers are present", () => {
    const req = new NextRequest("http://localhost/api/test");
    expect(getClientIP(req)).toBe("unknown");
  });
});
