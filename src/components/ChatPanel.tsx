"use client";

import { useState, useRef, useEffect } from "react";
import type { ChatMessage } from "@/lib/types";

interface ChatPanelProps {
  messages: ChatMessage[];
  loading: boolean;
  error: string | null;
  hasContext: boolean;
  onSend: (text: string) => void;
  onClear: () => void;
  onClose: () => void;
}

const QUICK_QUESTIONS = [
  "Should I wear a mask today?",
  "Best time to open windows?",
  "Safe for kids to play outside?",
  "What purifier CADR do I need?",
  "How to reduce cooking PM2.5?",
];

export default function ChatPanel({
  messages,
  loading,
  error,
  hasContext,
  onSend,
  onClear,
  onClose,
}: ChatPanelProps) {
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSend = () => {
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    onSend(text);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <section
      aria-label="AI Chat Assistant"
      className="fixed bottom-20 right-4 sm:right-6 z-40 w-[calc(100vw-2rem)] max-w-md bg-white border-2 border-green-500 rounded-2xl shadow-2xl flex flex-col h-[500px] max-h-[75vh]"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-green-50 rounded-t-2xl">
        <div className="flex items-center gap-2">
          <span className="text-green-700 text-lg" aria-hidden="true">🌿</span>
          <span className="font-bold text-gray-900">VayuMitra Chat</span>
          {!hasContext && (
            <span className="text-xs text-orange-900 bg-orange-100 border border-orange-300 rounded-full px-2 py-0.5">
              Live AQI active
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onClear}
            className="text-xs text-gray-700 hover:text-gray-950 px-2 py-1 rounded hover:bg-white"
            aria-label="Clear chat history"
          >
            🗑 Clear
          </button>
          <button
            type="button"
            onClick={onClose}
            className="text-sm text-gray-700 hover:text-gray-950 px-2 py-1 rounded hover:bg-white font-bold"
            aria-label="Close chat assistant"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Messages */}
      <div
        className="flex-1 overflow-y-auto p-4 space-y-3"
        role="log"
        aria-live="polite"
        aria-label="Chat messages"
      >
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                msg.role === "user"
                  ? "bg-blue-700 text-white rounded-br-sm"
                  : "bg-gray-100 text-gray-900 rounded-bl-sm"
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-2.5 text-sm text-gray-700">
              <span className="animate-pulse">VayuMitra is analyzing…</span>
            </div>
          </div>
        )}

        {error && (
          <div className="text-xs text-red-700 text-center py-1" role="alert">{error}</div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Quick Questions */}
      <div className="px-3 py-2 flex flex-wrap gap-1.5 border-t border-gray-100 bg-gray-50/50">
        {QUICK_QUESTIONS.slice(0, 4).map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => onSend(q)}
            disabled={loading}
            className="text-[11px] bg-blue-50 hover:bg-blue-100 text-blue-900 border border-blue-300 rounded-full px-2.5 py-1 transition-colors disabled:opacity-50 font-medium"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="px-4 pb-3 pt-2 border-t border-gray-200">
        <div className="flex gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about today's air quality…"
            rows={2}
            disabled={loading}
            className="flex-1 resize-none rounded-xl border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
            aria-label="Chat message input"
          />
          <button
            type="button"
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="self-end bg-blue-700 hover:bg-blue-800 text-white rounded-xl px-4 py-2 text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Send message"
          >
            Send
          </button>
        </div>
        <div className="text-xs text-gray-600 mt-1">Enter to send · Shift+Enter for new line</div>
      </div>
    </section>
  );
}
