"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { Send, ArrowLeft, List, Loader2, Play, Pause, Download, Check, CheckCheck } from "lucide-react";
import { MessagingMessage, UploadedAttachment } from "@/types/teacher";
import { useI18n } from "@/i18n";
import { VoiceRecorder } from "./VoiceRecorder";
import { FilePicker } from "./FilePicker";

interface MessageThreadProps {
  messages: MessagingMessage[];
  currentUserId: string;
  otherName: string;
  isLoading: boolean;
  hasMore: boolean;
  otherOnline: boolean;
  isTyping: boolean;
  onSend: (payload: Record<string, unknown>) => Promise<boolean>;
  onBack: () => void;
  onOpenConversations?: () => void;
  onLoadMore: () => void;
  onUploadFile: (file: File) => Promise<UploadedAttachment | null>;
}

const formatTime = (iso?: string) => {
  if (!iso) return "";
  return new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

const formatFileSize = (bytes?: number | null) => {
  if (!bytes) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1048576).toFixed(1)} MB`;
};

export const MessageThread = ({
  messages,
  currentUserId,
  otherName,
  isLoading,
  hasMore,
  otherOnline,
  isTyping,
  onSend,
  onBack,
  onOpenConversations,
  onLoadMore,
  onUploadFile,
}: MessageThreadProps) => {
  const { t } = useI18n();
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendText = async () => {
    const text = input.trim();
    if (!text || sending) return;
    setInput("");
    setSending(true);
    try {
      await onSend({ type: "message", message_type: "text", content: text });
    } finally {
      setSending(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendText();
    }
  };

  const handleVoiceRecording = useCallback(async (blob: Blob, duration: number) => {
    setSending(true);
    const up = await onUploadFile(new File([blob], `voice-${Date.now()}.webm`, { type: "audio/webm" }));
    if (up) {
      await onSend({
        type: "message",
        message_type: "voice",
        content: "",
        file_url: up.key,
        render_url: up.url,
        file_name: `voice-${Date.now()}.webm`,
        file_size: blob.size,
        file_type: "audio/webm",
        voice_duration: duration,
      });
    }
    setSending(false);
  }, [onUploadFile, onSend]);

  const handleFileSelected = useCallback(async (file: File, fileType: "photo" | "file") => {
    setSending(true);
    const up = await onUploadFile(file);
    if (up) {
      await onSend({
        type: "message",
        message_type: fileType,
        content: "",
        file_url: up.key,
        render_url: up.url,
        file_name: file.name,
        file_size: file.size,
        file_type: file.type,
      });
    }
    setSending(false);
  }, [onUploadFile, onSend]);

  const handleScroll = useCallback(() => {
    const el = containerRef.current;
    if (!el || isLoading || !hasMore) return;
    if (el.scrollTop < 100) {
      onLoadMore();
    }
  }, [isLoading, hasMore, onLoadMore]);

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-[#E8E6DC] bg-white shrink-0">
        <button
          type="button"
          onClick={onBack}
          className="md:hidden p-1.5 rounded-lg hover:bg-[#FAFAF5] text-[#38452E] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        {onOpenConversations && (
          <button
            type="button"
            onClick={onOpenConversations}
            title={t("messaging.switchConversation")}
            className="md:hidden p-1.5 rounded-lg hover:bg-[#FAFAF5] text-[#38452E] cursor-pointer"
          >
            <List className="w-4 h-4" />
          </button>
        )}
        <div className="relative">
          <div className="w-9 h-9 rounded-full bg-[#30402C] flex items-center justify-center text-white text-xs font-bold shadow-xs">
            {otherName[0]?.toUpperCase() || "?"}
          </div>
          <span
            className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-white transition-colors ${
              otherOnline ? "bg-[#3FA237]" : "bg-[#C4C7BA]"
            }`}
          />
        </div>
        <div>
          <h3 className="text-sm font-bold text-[#292907] leading-tight">{otherName}</h3>
          {isTyping ? (
            <p className="text-[11px] text-[#5F8744] font-medium animate-pulse flex items-center gap-1">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#5F8744] animate-bounce" />
              {t("messaging.typing")}
            </p>
          ) : otherOnline ? (
            <p className="text-[11px] text-[#3FA237] dark:text-[#5F8744] font-medium flex items-center gap-1">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#3FA237] animate-pulse" />
              {t("messaging.online")}
            </p>
          ) : (
            <p className="text-[11px] text-[#888A7E] dark:text-[#A1A397]">
              {t("messaging.offline")}
            </p>
          )}
        </div>
      </div>

      {/* Messages */}
      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto px-4 py-3 space-y-3"
      >
        {isLoading && messages.length === 0 && (
          <div className="flex justify-center py-8">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-[#30402C] border-t-transparent" />
          </div>
        )}

        {hasMore && messages.length > 0 && (
          <button
            type="button"
            onClick={onLoadMore}
            disabled={isLoading}
            className="w-full py-2 text-xs text-[#77796E] hover:text-[#30402C] cursor-pointer"
          >
            {isLoading ? t("messaging.loading") : t("messaging.loadOlderMessages")}
          </button>
        )}

        {!isLoading && messages.length === 0 && (
          <div className="py-12 text-center text-xs text-[#77796E]">
            {t("messaging.threadEmpty")}
          </div>
        )}

        {messages.map((msg) => {
          const isMine = msg.sender?.id === currentUserId;
          return (
            <div key={msg.id} className={`flex ${isMine ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[85%] sm:max-w-[75%] rounded-2xl overflow-hidden ${
                isMine
                  ? "bg-[#30402C] text-white rounded-br-md"
                  : "bg-[#F0F3E8] text-[#292907] rounded-bl-md"
              }`}>
                {/* Text message */}
                {msg.messageType === "text" && (
                  <div className="px-3.5 py-2.5">
                    <p className="text-xs leading-relaxed break-words whitespace-pre-wrap">{msg.content}</p>
                  </div>
                )}

                {/* Voice message */}
                {msg.messageType === "voice" && (
                  <div className="px-3.5 py-2.5">
                    <VoicePlayer
                      url={msg.fileUrl}
                      duration={msg.voiceDuration}
                      isMine={isMine}
                    />
                  </div>
                )}

                {/* Photo message */}
                {msg.messageType === "photo" && msg.fileUrl && (
                  <div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={msg.fileUrl}
                      alt={msg.fileName || t("messaging.photoAlt")}
                      className="max-w-full max-h-[300px] rounded-lg cursor-pointer"
                      onClick={() => window.open(msg.fileUrl, "_blank")}
                    />
                    {msg.content && (
                      <div className="px-3.5 py-2">
                        <p className="text-xs leading-relaxed break-words">{msg.content}</p>
                      </div>
                    )}
                  </div>
                )}

                {/* File message */}
                {msg.messageType === "file" && (
                  <div className="px-3.5 py-2.5">
                    <a
                      href={msg.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 hover:opacity-80"
                    >
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                        isMine ? "bg-white/20" : "bg-[#E8E6DC]"
                      }`}>
                        <Download className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold truncate">{msg.fileName || t("messaging.fileFallback")}</p>
                        <p className={`text-[10px] ${isMine ? "text-white/60" : "text-[#A1A397]"}`}>
                          {formatFileSize(msg.fileSize)}
                        </p>
                      </div>
                    </a>
                  </div>
                )}

                {/* Footer: time + read receipt */}
                <div className={`px-3.5 pb-2 flex items-center justify-end gap-1`}>
                  <span className={`text-[10px] ${isMine ? "text-white/50" : "text-[#A1A397]"}`}>
                    {formatTime(msg.createdAt)}
                  </span>
                  {isMine && (
                    msg.isRead
                      ? <CheckCheck className="w-3 h-3 text-blue-400" />
                      : <Check className="w-3 h-3 text-white/40" />
                  )}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="px-3 sm:px-4 py-2.5 sm:py-3 border-t border-[#E8E6DC] bg-white shrink-0">
        <div className="flex items-end gap-1.5 sm:gap-2">
          <div className="hidden sm:flex items-center gap-1">
            <VoiceRecorder onRecordingComplete={handleVoiceRecording} />
            <FilePicker onFileSelected={handleFileSelected} />
          </div>
          <textarea
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={t("messaging.typeMessage")}
            className="flex-1 px-3 py-2.5 border border-[#E8E6DC] rounded-xl text-xs resize-none focus:outline-none focus:ring-2 focus:ring-[#5F8744] min-h-[38px] max-h-[120px]"
          />
          {/* Mobile: voice/file inline */}
          <div className="flex sm:hidden items-center gap-0.5">
            <VoiceRecorder onRecordingComplete={handleVoiceRecording} />
            <FilePicker onFileSelected={handleFileSelected} />
          </div>
          <button
            type="button"
            onClick={handleSendText}
            disabled={!input.trim() || sending}
            className="p-2.5 bg-[#30402C] text-white rounded-xl hover:bg-[#42563A] transition-colors cursor-pointer disabled:opacity-50 shrink-0"
          >
            {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Voice message player
// ---------------------------------------------------------------------------

const VoicePlayer = ({ url, duration, isMine }: { url?: string; duration?: number | null; isMine: boolean }) => {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const toggle = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio(url);
      audioRef.current.onended = () => setPlaying(false);
    }
    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setPlaying(!playing);
  };

  const fmt = (s?: number | null) => {
    if (!s) return "0:00";
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  return (
    <div className="flex items-center gap-2.5 min-w-[180px]">
      <button
        type="button"
        onClick={toggle}
        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
          isMine ? "bg-white/20 text-white" : "bg-[#30402C] text-white"
        }`}
      >
        {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
      </button>
      <div className="flex-1">
        <div className={`h-1 rounded-full ${isMine ? "bg-white/30" : "bg-[#D8D8CC]"}`}>
          {playing && <div className={`h-full rounded-full w-2/5 ${isMine ? "bg-white" : "bg-[#30402C]"}`} />}
        </div>
        <span className={`text-[10px] mt-0.5 block ${isMine ? "text-white/60" : "text-[#A1A397]"}`}>
          {fmt(duration)}
        </span>
      </div>
    </div>
  );
};
