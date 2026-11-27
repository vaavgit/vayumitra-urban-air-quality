"use client";

import { memo, useState, useRef, useEffect, useCallback } from "react";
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

/**
 * Accessible modal chat drawer (`role="dialog"`, `aria-modal="true"`, Tab focus trap,
 * Escape close, and `aria-live="polite"` transcript) grounded in active city telemetry.
 */
const ChatPanel = memo(function ChatPanel({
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
  const panelRef = useRef<HTMLElement>(null);
  const firstFocusableRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // Focus trap + Escape-to-close for modal accessibility
  const handleKeyDownPanel = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    },
    [onClose]
  );

  // Move focus into dialog on open and restore prior focus on unmount
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    firstFocusableRef.current?.focus();
    return () => {
      previouslyFocused?.focus?.();
    };
  }, []);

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
      ref={panelRef}
      aria-label="AI Chat Assistant"
      aria-modal="true"
      role="dialog"
      onKeyDown={handleKeyDownPanel}
      className="animate-slide-up fixed bottom-22 sm:bottom-20 right-4 sm:right-6 z-40 w-[calc(100vw-2rem)] max-w-md flex flex-col h-[500px] max-h-[calc(100dvh-7rem)] rounded-2xl overflow-hidden border border-slate-200 bg-white/95 backdrop-blur-2xl shadow-2xl"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 bg-gradient-to-r from-emerald-50/90 to-sky-50/70 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="relative">
            <span className="text-xl" aria-hidden="true">🌿</span>
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-emerald-500 rounded-full border border-white animate-pulse" aria-hidden="true" />
          </div>
          <div>
            <div className="font-bold text-slate-900 text-sm leading-none">VayuMitra Chat</div>
            <div className="text-[10px] text-slate-600 mt-0.5 font-medium">
              {hasContext ? "Plan context loaded" : "Live AQI active"}
            </div>
          </div>
          {!hasContext && (
            <span className="text-[10px] text-amber-900 bg-amber-100 border border-amber-200 rounded-full px-2 py-0.5 font-semibold">
              No plan yet
            </span>
          )}
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onClear}
            className="text-xs text-slate-600 hover:text-slate-900 px-2 py-1.5 rounded-lg hover:bg-white transition-colors"
            aria-label="Clear chat history"
          >
            <span aria-hidden="true">🗑</span>
          </button>
          <button
            ref={firstFocusableRef}
            type="button"
            onClick={onClose}
            className="text-sm text-slate-600 hover:text-slate-900 px-2 py-1.5 rounded-lg hover:bg-white transition-colors font-bold"
            aria-label="Close chat assistant"
          >
            <span aria-hidden="true">✕</span>
          </button>
        </div>
      </div>

      {/* Messages */}
      <div
        className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/50"
        role="log"
        aria-live="polite"
        aria-label="Chat messages"
      >
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} animate-fade-in`}>
            {msg.role !== "user" && (
              <div
                className="w-7 h-7 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center text-xs mr-2 mt-0.5 shrink-0"
                aria-hidden="true"
              >
                🌿
              </div>
            )}
            <div
              className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                msg.role === "user"
                  ? "bg-slate-900 text-white rounded-br-sm shadow-sm"
                  : "bg-white border border-slate-200/90 text-slate-800 rounded-bl-sm shadow-2xs"
              }`}
            >
              <span className="sr-only">{msg.role === "user" ? "You: " : "VayuMitra: "}</span>
              {msg.content}
            </div>
            {msg.role === "user" && (
              <div
                className="w-7 h-7 rounded-full bg-slate-200 flex items-center justify-center text-xs ml-2 mt-0.5 shrink-0"
                aria-hidden="true"
              >
                👤
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex justify-start animate-fade-in" aria-label="VayuMitra is typing">
            <div
              className="w-7 h-7 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center text-xs mr-2 mt-0.5"
              aria-hidden="true"
            >
              🌿
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1.5 shadow-2xs" aria-hidden="true">
              <span className="typing-dot" />
              <span className="typing-dot" />
              <span className="typing-dot" />
            </div>
          </div>
        )}

        {error && (
          <div className="text-xs text-rose-800 text-center py-1.5 bg-rose-50 border border-rose-200 rounded-xl px-3" role="alert">
            {error}
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Quick Questions */}
      <div className="px-3 py-2.5 flex flex-wrap gap-1.5 border-t border-slate-200/80 bg-white shrink-0">
        {QUICK_QUESTIONS.slice(0, 4).map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => onSend(q)}
            disabled={loading}
            className="text-[11px] bg-slate-100 hover:bg-slate-200/80 text-slate-800 border border-slate-200 rounded-full px-2.5 py-1 transition-colors disabled:opacity-50 font-medium"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="px-4 pb-3.5 pt-2.5 border-t border-slate-200 bg-white shrink-0">
        <div className="flex gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about today's air quality…"
            rows={2}
            disabled={loading}
            className="flex-1 resize-none rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-900/15 focus:border-slate-400 focus:bg-white disabled:opacity-50 transition-colors"
            aria-label="Chat message input"
          />
          <button
            type="button"
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="self-end bg-slate-900 hover:bg-slate-800 text-white rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors disabled:opacity-40 disabled:cursor-not-allowed active:scale-95"
            aria-label="Send message"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
        <div className="text-[10px] text-slate-600 mt-1.5 text-center">Enter to send · Shift+Enter for new line</div>
      </div>
    </section>
  );
});

export default ChatPanel;
