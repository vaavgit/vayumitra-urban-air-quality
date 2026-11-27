import { describe, it, expect, vi, beforeEach } from "vitest";
import { createInteractionWithFallback, GEMINI_MODEL_CHAIN } from "@/lib/geminiClient";
import { GoogleGenAI } from "@google/genai";

const mockCreate = vi.fn();

vi.mock("@google/genai", () => ({
  GoogleGenAI: class {
    interactions = { create: mockCreate };
  },
}));

const MOCK_RESULT = { id: "test-interaction-id", output_text: "Hello" };

describe("createInteractionWithFallback", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("resolves with first model on success", async () => {
    mockCreate.mockResolvedValueOnce(MOCK_RESULT);
    const client = new GoogleGenAI({ apiKey: "key" });
    const { interaction, model } = await createInteractionWithFallback(client, {
      input: "test",
    });
    expect(model).toBe(GEMINI_MODEL_CHAIN[0]);
    expect(interaction.id).toBe("test-interaction-id");
    expect(mockCreate).toHaveBeenCalledTimes(1);
  });

  it("falls over to second model when first returns 503", async () => {
    mockCreate
      .mockRejectedValueOnce(new Error("503 high demand"))
      .mockResolvedValueOnce(MOCK_RESULT);
    const client = new GoogleGenAI({ apiKey: "key" });
    const { model } = await createInteractionWithFallback(client, { input: "test" });
    expect(model).toBe(GEMINI_MODEL_CHAIN[1]);
    expect(mockCreate).toHaveBeenCalledTimes(2);
  });

  it("falls over to third model when first two fail", async () => {
    mockCreate
      .mockRejectedValueOnce(new Error("503"))
      .mockRejectedValueOnce(new Error("503"))
      .mockResolvedValueOnce(MOCK_RESULT);
    const client = new GoogleGenAI({ apiKey: "key" });
    const { model } = await createInteractionWithFallback(client, { input: "test" });
    expect(model).toBe(GEMINI_MODEL_CHAIN[2]);
    expect(mockCreate).toHaveBeenCalledTimes(3);
  });

  it("throws when all models fail", async () => {
    mockCreate.mockRejectedValue(new Error("all down"));
    const client = new GoogleGenAI({ apiKey: "key" });
    await expect(
      createInteractionWithFallback(client, { input: "test" })
    ).rejects.toThrow("all down");
    expect(mockCreate).toHaveBeenCalledTimes(GEMINI_MODEL_CHAIN.length);
  });

  it("throws a generic error when last failure is not an Error instance", async () => {
    mockCreate.mockRejectedValue("string error");
    const client = new GoogleGenAI({ apiKey: "key" });
    await expect(
      createInteractionWithFallback(client, { input: "test" })
    ).rejects.toThrow("All Gemini models unavailable");
  });

  it("passes system_instruction and store flag to the model", async () => {
    mockCreate.mockResolvedValueOnce(MOCK_RESULT);
    const client = new GoogleGenAI({ apiKey: "key" });
    await createInteractionWithFallback(client, {
      input: "test",
      system_instruction: "Be helpful",
      store: true,
    });
    expect(mockCreate).toHaveBeenCalledWith(
      expect.objectContaining({
        input: "test",
        system_instruction: "Be helpful",
        store: true,
        model: GEMINI_MODEL_CHAIN[0],
      }),
      expect.objectContaining({ timeout: 12_000, maxRetries: 0 })
    );
  });
});
