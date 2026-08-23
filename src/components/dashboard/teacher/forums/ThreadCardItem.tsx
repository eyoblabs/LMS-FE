"use client";

import React from "react";
import { Lock, MessageSquare, Pin } from "lucide-react";
import { ForumThreadSummary } from "@/types/teacher";

interface ThreadCardItemProps {
  thread: ForumThreadSummary;
  onOpen: (thread: ForumThreadSummary) => void;
  onTogglePin: (thread: ForumThreadSummary) => void;
  onDelete: (thread: ForumThreadSummary) => void;
}

const formatActivity = (value?: string | null): string => {
  if (!value) return "No replies yet";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return `Last activity ${date.toLocaleDateString()} at ${date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  })}`;
};

export function ThreadCardItem({ thread, onOpen, onTogglePin, onDelete }: ThreadCardItemProps) {
  const authorName = thread.author?.fullName || thread.author?.email || "Unknown";

  return (
    <div className="group bg-white border border-[#E8E6DC] rounded-2xl p-4 hover:border-[#D6DCBF] transition-all shadow-xs">
      <div className="flex items-start justify-between gap-3">
        <button
          type="button"
          onClick={() => onOpen(thread)}
          className="flex items-start gap-3 flex-1 min-w-0 text-left cursor-pointer"
        >
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EFF2E5] text-[#40572D]">
            <MessageSquare className="w-4 h-4" />
          </span>
          <span className="min-w-0">
            <span className="flex items-center gap-1.5">
              {thread.isPinned && <Pin className="w-3.5 h-3.5 text-[#B8860B] shrink-0" />}
              {thread.isLocked && <Lock className="w-3.5 h-3.5 text-red-500 shrink-0" />}
              <span className="font-bold text-sm font-bricolage text-[#292907] truncate group-hover:underline">
                {thread.title}
              </span>
            </span>
            <span className="block mt-1 font-manrope text-xs text-[#77796E]">
              by {authorName} · {thread.postCount} {thread.postCount === 1 ? "post" : "posts"}
            </span>
          </span>
        </button>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            aria-label={thread.isPinned ? "Unpin thread" : "Pin thread"}
            title={thread.isPinned ? "Unpin" : "Pin to top"}
            onClick={() => onTogglePin(thread)}
            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
              thread.isPinned
                ? "text-[#B8860B] bg-[#FBF4E4]"
                : "text-[#A1A397] hover:text-[#292907] hover:bg-gray-50"
            }`}
          >
            <Pin className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            aria-label="Delete thread"
            title="Delete thread"
            onClick={() => onDelete(thread)}
            className="p-1.5 rounded-lg text-[#A1A397] hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
              <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6h14Z" />
            </svg>
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-[#EFEEE7]">
        <span className="font-manrope text-[11px] text-[#A1A397]">{formatActivity(thread.lastActivityAt || thread.updatedAt)}</span>
        <button
          type="button"
          onClick={() => onOpen(thread)}
          className="font-manrope text-xs font-bold text-[#40572D] hover:underline cursor-pointer"
        >
          Open thread →
        </button>
      </div>
    </div>
  );
}
