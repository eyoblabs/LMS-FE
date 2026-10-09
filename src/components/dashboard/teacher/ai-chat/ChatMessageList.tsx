"use client";

import React from "react";
import Image from "next/image";
import { Sparkles, AlertTriangle, RefreshCw, Volume2 } from "lucide-react";
import { AiChatMessage } from "@/types/teacher";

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
    <div className="flex-1 overflow-y-auto px-3.5 py-4 space-y-3.5 bg-[#FCFBF7] dark:bg-[#121610] min-h-0">
      {isLoading && messages.length === 0 && (
        <div className="flex justify-center items-center py-6">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-[#30402C] dark:border-[#D9A441] border-t-transparent" />
        </div>
      )}
      {messages.length === 0 && !isLoading && (
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <div className="w-11 h-11 rounded-full bg-linear-to-br from-[#F0C75E] to-[#D9A441] flex items-center justify-center mb-3 shadow-md shadow-[#D9A441]/30">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <p className="text-xs font-bold text-[#292907] dark:text-[#ECE9DD]">How can I help you today?</p>
          <p className="text-[11px] text-[#77796E] dark:text-[#A0A896] mt-1 max-w-65">
            Theology or Ge&apos;ez translation — answered strictly from approved documents.
          </p>
        </div>
      )}
      {messages.map((m, idx) => (
        <div key={m.id} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
          <div
            className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${m.role === "user"
                ? "bg-linear-to-br from-[#30402C] to-[#40572D] text-white rounded-br-md shadow-xs"
                : "bg-white dark:bg-[#1C2518] border border-[#E8E6DC] dark:border-[#283522] text-[#38452E] dark:text-[#ECE9DD] rounded-bl-md shadow-xs"
              }`}
          >
            {m.content === "" && isSending && idx === messages.length - 1 ? (
              <div className="flex items-center gap-2">
                <Image
                  src="/assets/icons8-mind-transparent.gif"
                  alt="AI thinking"
                  width={24}
                  height={24}
                  unoptimized
                  className="object-contain"
                />
                <span className="text-[11px] text-[#77796E] dark:text-[#A0A896]">AI is thinking...</span>
              </div>
            ) : m.role === "assistant" && m.content === "" && idx === messages.length - 1 ? (
              <div className="flex flex-col items-start gap-2">
                <span className="flex items-center gap-1.5 text-[10px] font-bold text-[#A33A2C] dark:text-[#E57373]">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                  Request failed
                </span>
                <button
                  type="button"
                  onClick={onRetry}
                  disabled={isSending}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-[#30402C] dark:bg-[#3D5237] text-white text-[11px] font-bold rounded-lg hover:bg-[#42563A] dark:hover:bg-[#4C6645] transition-colors cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw className="w-3 h-3" />
                  Retry
                </button>
              </div>
            ) : (
              <p className="whitespace-pre-wrap">{m.content}</p>
            )}
            {m.role === "assistant" && m.content !== "" && (
              <div className="flex items-center gap-2.5 mt-2 pt-2 border-t border-[#F2F1EA] dark:border-[#283522]">
                <span className="text-[10px] text-[#A1A397] dark:text-[#8C9384]">{formatTime(m.createdAt)}</span>
                <button
                  type="button"
                  onClick={() => onAudio(m)}
                  className="flex items-center gap-1 text-[10px] font-bold text-[#52683B] dark:text-[#A2BA88] hover:underline cursor-pointer"
                >
                  <Volume2 className="w-3 h-3" />
                  {m.audioUrl ? "Play" : "Audio"}
                </button>
                {m.citations && m.citations.length > 0 && (
                  <span className="text-[10px] text-[#A1A397] dark:text-[#8C9384]">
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
