"use client";

import React from "react";
import { Lock, MessageSquare, Pin } from "lucide-react";
import { ForumThreadSummary } from "@/types/teacher";
import { useI18n } from "@/i18n";

interface ThreadCardItemProps {
  thread: ForumThreadSummary;
  onOpen: (thread: ForumThreadSummary) => void;
  onTogglePin: (thread: ForumThreadSummary) => void;
  onDelete: (thread: ForumThreadSummary) => void;
}

export function ThreadCardItem({ thread, onOpen, onTogglePin, onDelete }: ThreadCardItemProps) {
  const { t } = useI18n();

  const formatActivity = (value?: string | null): string => {
    if (!value) return t("forums.noReplies");
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    return t("forums.lastActivity", {
      date: date.toLocaleDateString(),
      time: date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    });
  };

  const authorName = thread.author?.fullName || thread.author?.email || t("forums.fallbackAuthor");

  return (
    <div className="group bg-white border border-[#E8E6DC] rounded-2xl p-4 hover:border-[#D6DCBF] transition-all shadow-xs dark:bg-[#182015] dark:border-[#333a2e] dark:hover:border-[#3a4a31]">
      <div className="flex items-start justify-between gap-3">
        <button
          type="button"
          onClick={() => onOpen(thread)}
          className="flex items-start gap-3 flex-1 min-w-0 text-left cursor-pointer"
        >
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EFF2E5] text-[#40572D] dark:bg-[#2a3322] dark:text-[#a3c287]">
            <MessageSquare className="w-4 h-4" />
          </span>
          <span className="min-w-0">
            <span className="flex items-center gap-1.5">
              {thread.isPinned && <Pin className="w-3.5 h-3.5 text-[#B8860B] shrink-0" />}
              {thread.isLocked && <Lock className="w-3.5 h-3.5 text-red-500 shrink-0" />}
              <span className="font-bold text-sm font-bricolage text-[#292907] truncate group-hover:underline dark:text-[#ece9dd]">
                {thread.title}
              </span>
            </span>
            <span className="block mt-1 font-manrope text-xs text-[#77796E] dark:text-[#8b8e82]">
              {t("forums.byline", { author: authorName, count: thread.postCount, s: thread.postCount === 1 ? "" : "s" })}
            </span>
          </span>
        </button>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            aria-label={thread.isPinned ? t("forums.unpinThread") : t("forums.pinThread")}
            title={thread.isPinned ? t("forums.unpin") : t("forums.pinToTop")}
            onClick={() => onTogglePin(thread)}
            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
              thread.isPinned
                ? "text-[#B8860B] bg-[#FBF4E4] dark:bg-[#38301a]"
                : "text-[#A1A397] hover:text-[#292907] hover:bg-gray-50 dark:text-[#8b8e82] dark:hover:text-[#ece9dd] dark:hover:bg-[#242b1f]"
            }`}
          >
            <Pin className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            aria-label={t("forums.deleteThread")}
            title={t("forums.deleteThread")}
            onClick={() => onDelete(thread)}
            className="p-1.5 rounded-lg text-[#A1A397] hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer dark:text-[#8b8e82] dark:hover:bg-red-950/40"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
              <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6h14Z" />
            </svg>
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-[#EFEEE7] dark:border-[#2a2f22]">
        <span className="font-manrope text-[11px] text-[#A1A397] dark:text-[#8b8e82]">{formatActivity(thread.lastActivityAt || thread.updatedAt)}</span>
        <button
          type="button"
          onClick={() => onOpen(thread)}
          className="font-manrope text-xs font-bold text-[#40572D] hover:underline cursor-pointer dark:text-[#a3c287]"
        >
          {t("forums.openThread")}
        </button>
      </div>
    </div>
  );
}
