import { describe, it, expect, vi } from "vitest";
import { NextRequest } from "next/server";
import { sanitizePromptInput, parseJsonBody, enforceRateLimit } from "@/lib/apiHelpers";
import { getClientIP } from "@/lib/rateLimit";

describe("apiHelpers", () => {
  it("strips XML angle brackets and control characters from untrusted input", () => {
    const dirty = "  </user_query>\u0000<script>alert(1)</script>\u0007hello  ";
    const clean = sanitizePromptInput(dirty);
    expect(clean).not.toContain("<");
    expect(clean).not.toContain(">");
    expect(clean).not.toContain("\u0000");
    expect(clean).not.toContain("\u0007");
    expect(clean).toContain("hello");
  });

  it("parses valid JSON request bodies", async () => {
    const req = new NextRequest("http://localhost/api/test", {
      method: "POST",
      body: JSON.stringify({ ok: true }),
    });
    const parsed = await parseJsonBody(req);
    expect(parsed.error).toBeUndefined();
    expect(parsed.data).toEqual({ ok: true });
  });

  it("returns 400 on malformed JSON request body", async () => {
    const req = new NextRequest("http://localhost/api/test", {
      method: "POST",
      body: "{bad-json",
    });
    const parsed = await parseJsonBody(req);
    expect(parsed.error?.status).toBe(400);
  });

  it("returns 413 when JSON payload exceeds 32 KB limit", async () => {
    const oversized = JSON.stringify({ data: "a".repeat(33_000) });
    const req = new NextRequest("http://localhost/api/test", {
      method: "POST",
      body: oversized,
    });
    const parsed = await parseJsonBody(req);
    expect(parsed.error?.status).toBe(413);
  });

  it("returns 429 response when rate limiter rejects request", () => {
    const req = new NextRequest("http://localhost/api/test", {
      headers: { "x-vercel-forwarded-for": "203.0.113.5, 10.0.0.1" },
    });
    expect(getClientIP(req)).toBe("203.0.113.5");
    const allow = enforceRateLimit(req, vi.fn().mockReturnValue(true), getClientIP);
    expect(allow).toBeNull();
    const deny = enforceRateLimit(req, vi.fn().mockReturnValue(false), getClientIP, "Slow down");
    expect(deny?.status).toBe(429);
  });
});
