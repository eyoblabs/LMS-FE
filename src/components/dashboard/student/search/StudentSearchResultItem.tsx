"use client";

import React from "react";
import { FuseResult } from "fuse.js";
import {
  BookOpen,
  Layers,
  FileText,
  CheckSquare,
  Video,
  Compass,
  CornerDownLeft,
} from "lucide-react";
import { SearchKind, SearchRecord } from "@/lib/search/studentSearch";
import { HighlightedText } from "@/components/dashboard/teacher/search/SearchHighlight";
import { cn } from "@/lib/utils";

const KIND_ICONS: Record<SearchKind, React.ReactNode> = {
  course: <BookOpen className="w-3.5 h-3.5 text-[#30402C] dark:text-[#A7DB98]" />,
  program: <Layers className="w-3.5 h-3.5 text-[#D9A441] dark:text-[#E5BE64]" />,
  assignment: <FileText className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />,
  assessment: <CheckSquare className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />,
  "live-class": <Video className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />,
  page: <Compass className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />,
};

interface StudentSearchResultItemProps {
  item: SearchRecord;
  matches?: FuseResult<SearchRecord>["matches"];
  isActive: boolean;
  onSelect: () => void;
  onMouseEnter: () => void;
  itemRef?: (el: HTMLButtonElement | null) => void;
}

export function StudentSearchResultItem({
  item,
  matches,
  isActive,
  onSelect,
  onMouseEnter,
  itemRef,
}: StudentSearchResultItemProps) {
  const titleMatches = matches?.find((m) => m.key === "title")?.indices;

  return (
    <button
      ref={itemRef}
      type="button"
      role="option"
      aria-selected={isActive}
      onMouseEnter={onMouseEnter}
      onClick={onSelect}
      className={cn(
        "w-[calc(100%-8px)] text-left px-3.5 py-2 mx-1 rounded-xl flex items-center justify-between gap-3 transition-colors cursor-pointer",
        isActive
          ? "bg-[#F3EFE6] dark:bg-[#283222] text-[#1F241A] dark:text-[#E8ECE2]"
          : "hover:bg-[#FAF8F2] dark:hover:bg-[#222A1E] text-[#292907] dark:text-[#ECE9DD]"
      )}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-7 h-7 rounded-lg bg-[#F5F2E9] dark:bg-[#2D3627] flex items-center justify-center shrink-0">
          {KIND_ICONS[item.kind]}
        </div>
        <div className="min-w-0">
          <p className="text-xs font-bold truncate">
            <HighlightedText text={item.title} indices={titleMatches} />
          </p>
          <p className="text-[11px] text-[#7A8272] dark:text-[#A0A898] truncate">
            {item.subtitle}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {item.tag && (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#E6EFE2] dark:bg-[#283922] text-[#30402C] dark:text-[#B2E2A6]">
            {item.tag}
          </span>
        )}
        {isActive && <CornerDownLeft className="w-3.5 h-3.5 text-[#888F80]" />}
      </div>
    </button>
  );
}
