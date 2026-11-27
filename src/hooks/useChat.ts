"use client";

import { useState, useCallback, useRef } from "react";
import type { ChatMessage } from "@/lib/types";

export interface ChatContext {
  cityName: string;
  aqi: number;
  category: string;
  dominantPollutant: string;
  pm25: number;
  pm10: number;
  persona: string;
}

export interface UseChatReturn {
  messages: ChatMessage[];
  loading: boolean;
  error: string | null;
  sendMessage: (text: string, context: ChatContext) => Promise<void>;
  clearChat: () => void;
}

const INITIAL_GREETING =
  "🌿 Namaste! I'm VayuMitra, your personal air quality copilot. Select your city and generate your plan first, then ask me anything about today's air quality, health precautions, or sustainable choices!";

/**
 * React hook managing stateful multi-turn Q&A with `/api/chat`, tracking `interactionId`
 * across turns so follow-up questions remain grounded in the active city's telemetry.
 */
export function useChat(): UseChatReturn {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: INITIAL_GREETING,
      timestamp: new Date().toISOString(),
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const interactionIdRef = useRef<string | null>(null);

  const sendMessage = useCallback(async (text: string, context: ChatContext) => {
    const userMsg: ChatMessage = {
      role: "user",
      content: text,
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          interactionId: interactionIdRef.current,
          context,
        }),
      });
      const json = (await res.json()) as {
        reply?: string;
        interactionId?: string | null;
        error?: string;
      };
      if (!res.ok) throw new Error(json.error || `HTTP ${res.status}`);

      if (json.interactionId) interactionIdRef.current = json.interactionId;

      const assistantMsg: ChatMessage = {
        role: "assistant",
        content: json.reply ?? "",
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Chat failed");
    } finally {
      setLoading(false);
    }
  }, []);

  const clearChat = useCallback(() => {
    interactionIdRef.current = null;
    setError(null);
    setMessages([
      {
        role: "assistant",
        content: "🌿 Chat cleared. How can I help you with today's air quality?",
        timestamp: new Date().toISOString(),
      },
    ]);
  }, []);

  return { messages, loading, error, sendMessage, clearChat };
}
