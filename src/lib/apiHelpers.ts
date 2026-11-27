import { NextRequest, NextResponse } from "next/server";

const MAX_JSON_BODY_BYTES = 32_768;

/**
 * Strips angle brackets and control characters from untrusted user-supplied text
 * before embedding inside prompt XML delimiters (`<user_query>`, `<city_input>`).
 */
export function sanitizePromptInput(raw: string): string {
  const withoutBrackets = raw.replace(/[<>]/g, " ");
  let cleaned = "";
  for (let i = 0; i < withoutBrackets.length; i += 1) {
    const code = withoutBrackets.charCodeAt(i);
    if (code >= 32 && code !== 127) {
      cleaned += withoutBrackets[i];
    }
  }
  return cleaned.trim();
}

/**
 * Parses an incoming JSON request body safely with a 32 KB payload cap, returning either
 * `{ data }` or a standardized HTTP 400 / 413 `NextResponse` when malformed or oversized.
 */
export async function parseJsonBody(
  req: NextRequest
): Promise<{ data: unknown; error?: never } | { data?: never; error: NextResponse }> {
  try {
    const rawText = await req.text();
    if (rawText.length > MAX_JSON_BODY_BYTES) {
      return {
        error: NextResponse.json({ error: "Payload too large" }, { status: 413 }),
      };
    }
    const data: unknown = JSON.parse(rawText);
    return { data };
  } catch {
    return {
      error: NextResponse.json({ error: "Invalid JSON body" }, { status: 400 }),
    };
  }
}

/**
 * Applies a bounded per-IP rate limiter to an incoming request and returns a
 * `429 Too Many Requests` response if the quota is exhausted, or `null` otherwise.
 */
export function enforceRateLimit(
  req: NextRequest,
  checkLimit: (ip: string) => boolean,
  getIp: (request: NextRequest) => string,
  message = "Rate limit exceeded."
): NextResponse | null {
  const ip = getIp(req);
  if (!checkLimit(ip)) {
    return NextResponse.json({ error: message }, { status: 429 });
  }
  return null;
}
