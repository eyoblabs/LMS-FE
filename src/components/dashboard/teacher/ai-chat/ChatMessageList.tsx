"use client";

import React from "react";
import { Sparkles, AlertTriangle, RefreshCw, Volume2 } from "lucide-react";
import { AiChatMessage } from "@/lib/api/teacherApi";

interface ChatMessageListProps {
  messages: AiChatMessage[];
  isLoading: boolean;
  isSending: boolean;
  onRetry: () => void;
  onAudio: (message: AiChatMessage) => void;
}

const formatTime = (iso?: string) => {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  } catch {
    return "";
  }
};

export const ChatMessageList = ({
  messages,
  isLoading,
  isSending,
  onRetry,
  onAudio,
}: ChatMessageListProps) => {
  return (
    <div className="flex-1 overflow-y-auto px-3.5 py-4 space-y-3.5 bg-[#FCFBF7] min-h-0">
      {isLoading && messages.length === 0 && (
        <div className="flex justify-center items-center py-6">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-[#30402C] border-t-transparent" />
        </div>
      )}
      {messages.length === 0 && !isLoading && (
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <div className="w-11 h-11 rounded-full bg-linear-to-br from-[#F0C75E] to-[#D9A441] flex items-center justify-center mb-3 shadow-md shadow-[#D9A441]/30">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <p className="text-xs font-bold text-[#292907]">How can I help you today?</p>
          <p className="text-[11px] text-[#77796E] mt-1 max-w-65">
            Theology, Ge&apos;ez translation, or spiritual guidance — answered strictly from approved documents.
          </p>
        </div>
      )}
      {messages.map((m, idx) => (
        <div key={m.id} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
          <div
            className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${m.role === "user"
                ? "bg-linear-to-br from-[#30402C] to-[#40572D] text-white rounded-br-md shadow-xs"
                : "bg-white border border-[#E8E6DC] text-[#38452E] rounded-bl-md shadow-xs"
              }`}
          >
            {m.content === "" && isSending && idx === messages.length - 1 ? (
              <span className="flex items-center gap-1 text-[#77796E]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#A1A397] animate-pulse" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#A1A397] animate-pulse [animation-delay:150ms]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#A1A397] animate-pulse [animation-delay:300ms]" />
              </span>
            ) : m.role === "assistant" && m.content === "" && idx === messages.length - 1 ? (
              <div className="flex flex-col items-start gap-2">
                <span className="flex items-center gap-1.5 text-[10px] font-bold text-[#A33A2C]">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                  Request failed
                </span>
                <button
                  type="button"
                  onClick={onRetry}
                  disabled={isSending}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-[#30402C] text-white text-[11px] font-bold rounded-lg hover:bg-[#42563A] transition-colors cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw className="w-3 h-3" />
                  Retry
                </button>
              </div>
            ) : (
              <p className="whitespace-pre-wrap">{m.content}</p>
            )}
            {m.role === "assistant" && m.content !== "" && (
              <div className="flex items-center gap-2.5 mt-2 pt-2 border-t border-[#F2F1EA]">
                <span className="text-[10px] text-[#A1A397]">{formatTime(m.createdAt)}</span>
                <button
                  type="button"
                  onClick={() => onAudio(m)}
                  className="flex items-center gap-1 text-[10px] font-bold text-[#52683B] hover:underline cursor-pointer"
                >
                  <Volume2 className="w-3 h-3" />
                  {m.audioUrl ? "Play" : "Audio"}
                </button>
                {m.citations && m.citations.length > 0 && (
                  <span className="text-[10px] text-[#A1A397]">
                    {m.citations.length} source{m.citations.length > 1 ? "s" : ""}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
