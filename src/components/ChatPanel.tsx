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
      className="animate-slide-up fixed bottom-22 sm:bottom-20 right-4 sm:right-6 z-40 w-[calc(100vw-2rem)] max-w-md flex flex-col h-[500px] max-h-[calc(100dvh-7rem)] rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
      style={{ background: "rgba(15,23,42,0.97)", backdropFilter: "blur(24px)" }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-4 py-3 border-b border-white/10 shrink-0"
        style={{ background: "linear-gradient(135deg, rgba(16,185,129,0.15), rgba(59,130,246,0.1))" }}
      >
        <div className="flex items-center gap-2.5">
          <div className="relative">
            <span className="text-xl" aria-hidden="true">🌿</span>
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-green-400 rounded-full border border-gray-900 animate-pulse" />
          </div>
          <div>
            <div className="font-bold text-white text-sm leading-none">VayuMitra Chat</div>
            <div className="text-[10px] text-gray-400 mt-0.5">
              {hasContext ? "Plan context loaded" : "Live AQI active"}
            </div>
          </div>
          {!hasContext && (
            <span className="text-[10px] text-orange-300 bg-orange-500/10 border border-orange-500/30 rounded-full px-2 py-0.5 font-medium">
              No plan yet
            </span>
          )}
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onClear}
            className="text-xs text-gray-400 hover:text-gray-200 px-2 py-1.5 rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Clear chat history"
          >
            🗑
          </button>
          <button
            type="button"
            onClick={onClose}
            className="text-sm text-gray-400 hover:text-white px-2 py-1.5 rounded-lg hover:bg-white/10 transition-colors font-bold"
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
        {messages.length === 0 && !loading && (
          <div className="text-center py-6">
            <div className="text-3xl mb-2 animate-float">🌿</div>
            <p className="text-sm text-gray-400">Ask me anything about your city&apos;s air quality!</p>
            <p className="text-xs text-gray-600 mt-1">I use live AQI data + your persona to answer.</p>
          </div>
        )}

        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} animate-fade-in`}>
            {msg.role !== "user" && (
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-green-500 to-teal-500 flex items-center justify-center text-xs mr-2 mt-0.5 shrink-0">
                🌿
              </div>
            )}
            <div
              className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                msg.role === "user"
                  ? "bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-br-sm shadow-lg"
                  : "bg-white/8 border border-white/10 text-gray-200 rounded-bl-sm"
              }`}
            >
              {msg.content}
            </div>
            {msg.role === "user" && (
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center text-xs ml-2 mt-0.5 shrink-0">
                👤
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex justify-start animate-fade-in">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-green-500 to-teal-500 flex items-center justify-center text-xs mr-2 mt-0.5">
              🌿
            </div>
            <div className="bg-white/8 border border-white/10 rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1.5">
              <span className="typing-dot" />
              <span className="typing-dot" />
              <span className="typing-dot" />
            </div>
          </div>
        )}

        {error && (
          <div className="text-xs text-red-400 text-center py-1 bg-red-500/10 rounded-xl px-3" role="alert">{error}</div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Quick Questions */}
      <div className="px-3 py-2.5 flex flex-wrap gap-1.5 border-t border-white/5 bg-white/3 shrink-0">
        {QUICK_QUESTIONS.slice(0, 4).map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => onSend(q)}
            disabled={loading}
            className="text-[10px] bg-blue-500/10 hover:bg-blue-500/20 text-blue-300 border border-blue-500/20 rounded-full px-2.5 py-1 transition-all hover:scale-105 disabled:opacity-50 font-medium"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="px-4 pb-4 pt-3 border-t border-white/10 bg-white/3 shrink-0">
        <div className="flex gap-2 search-glow rounded-2xl">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about today's air quality…"
            rows={2}
            disabled={loading}
            className="flex-1 resize-none rounded-2xl bg-white/5 border border-white/10 px-3 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:bg-white/8 disabled:opacity-50 transition-all"
            aria-label="Chat message input"
          />
          <button
            type="button"
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="self-end bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white rounded-2xl px-4 py-2.5 text-sm font-semibold transition-all hover:shadow-lg hover:shadow-blue-500/25 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
            aria-label="Send message"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
          </button>
        </div>
        <div className="text-[10px] text-gray-600 mt-1.5 text-center">Enter to send · Shift+Enter for new line</div>
      </div>
    </section>
  );
}
