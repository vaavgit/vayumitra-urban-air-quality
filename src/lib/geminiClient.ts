import { GoogleGenAI } from "@google/genai";

export const GEMINI_MODEL_CHAIN = [
  "gemini-3.8-flash",
  "gemini-3.5-flash-lite",
  "gemini-3.1-flash-lite",
] as const;

export interface GeminiInteractionInput {
  input: string;
  system_instruction?: string;
  response_format?: {
    type: "text";
    mime_type: "application/json";
    schema: Record<string, unknown>;
  };
  store?: boolean;
  previous_interaction_id?: string;
}

export interface GeminiInteractionResult {
  id: string;
  output_text?: string | null;
}

/**
 * Executes a non-streaming Gemini Interactions API request with fast fail-over
 * across `GEMINI_MODEL_CHAIN` so transient 503 high-demand spikes never stall responses.
 */
export async function createInteractionWithFallback(
  client: GoogleGenAI,
  payload: GeminiInteractionInput,
  timeoutMs = 12_000
): Promise<{ interaction: GeminiInteractionResult; model: string }> {
  let lastError: unknown;

  for (const model of GEMINI_MODEL_CHAIN) {
    try {
      const interaction = (await client.interactions.create(
        {
          ...payload,
          model,
        } as Parameters<GoogleGenAI["interactions"]["create"]>[0],
        { timeout: timeoutMs, maxRetries: 0 }
      )) as unknown as GeminiInteractionResult;
      return { interaction, model };
    } catch (err: unknown) {
      lastError = err;
      const msg = err instanceof Error ? err.message : String(err);
      console.warn(`[gemini] Model ${model} failed, trying next fallback: ${msg}`);
    }
  }

  throw lastError instanceof Error ? lastError : new Error("All Gemini models unavailable");
}
