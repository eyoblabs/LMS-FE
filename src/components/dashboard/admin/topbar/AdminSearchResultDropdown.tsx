"use client";

import React from "react";
import { FuseResult } from "fuse.js";
import { BookOpen, Users, ShieldCheck, Compass, Bell, ArrowRight } from "lucide-react";
import { AdminSearchRecord, AdminSearchKind } from "./adminSearch";
import { HighlightedText } from "@/components/dashboard/teacher/search/SearchHighlight";
import { cn } from "@/lib/utils";

const KIND_ICONS: Record<AdminSearchKind, React.ReactNode> = {
  course: <BookOpen className="w-3.5 h-3.5 text-[#D9A441]" />,
  user: <Users className="w-3.5 h-3.5 text-[#304831] dark:text-[#93A68F]" />,
  governance: <ShieldCheck className="w-3.5 h-3.5 text-[#5A6B52] dark:text-[#A8B8A0]" />,
  navigation: <Compass className="w-3.5 h-3.5 text-[#4E6B4B] dark:text-[#B0C4AC]" />,
  action: <Bell className="w-3.5 h-3.5 text-[#C46835]" />,
};

interface AdminSearchResultDropdownProps {
  results: FuseResult<AdminSearchRecord>[];
  safeActiveIndex: number;
  trimmedQuery: string;
  itemRefs: React.MutableRefObject<(HTMLButtonElement | null)[]>;
  onSelect: (record: AdminSearchRecord) => void;
  onSetActiveIndex: (index: number) => void;
}

export function AdminSearchResultDropdown({
  results,
  safeActiveIndex,
  trimmedQuery,
  itemRefs,
  onSelect,
  onSetActiveIndex,
}: AdminSearchResultDropdownProps) {
  if (results.length === 0) {
    return (
      <div className="absolute left-0 right-0 top-[calc(100%+8px)] bg-white dark:bg-[#1C2218] border border-[#E8E6DC] dark:border-[#333A2E] rounded-xl shadow-xl p-5 text-center z-50">
        <p className="text-xs font-medium text-[#737669] dark:text-[#A8AB9D]">
          No results found for &ldquo;<span className="font-semibold text-[#292907] dark:text-[#ECE9DD]">{trimmedQuery}</span>&rdquo;
        </p>
      </div>
    );
  }

  return (
    <div
      id="admin-search-dropdown"
      role="listbox"
      className="absolute left-0 right-0 top-[calc(100%+8px)] bg-white dark:bg-[#1C2218] border border-[#E8E6DC] dark:border-[#333A2E] rounded-xl shadow-xl z-50 max-h-105 overflow-y-auto py-1 font-manrope"
    >
      {results.map((res, index) => {
        const item = res.item;
        const isSelected = index === safeActiveIndex;
        const titleIndices = res.matches?.find((m) => m.key === "title")?.indices;

        return (
          <button
            key={item.id}
            id={`admin-search-item-${index}`}
            ref={(el) => {
              itemRefs.current[index] = el;
            }}
            type="button"
            role="option"
            aria-selected={isSelected}
            onMouseEnter={() => onSetActiveIndex(index)}
            onMouseDown={(e) => {
              e.preventDefault();
              onSelect(item);
            }}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors cursor-pointer",
              isSelected
                ? "bg-[#F5F4EE] dark:bg-[#283223]"
                : "bg-transparent hover:bg-[#FAF9F3] dark:hover:bg-[#242C1F]"
            )}
          >
            <span className="shrink-0 w-7 h-7 rounded-lg bg-[#F0F1E7] dark:bg-[#2B3525] flex items-center justify-center">
              {KIND_ICONS[item.kind]}
            </span>
            <span className="flex-1 min-w-0">
              <span className="block text-xs font-semibold text-[#292907] dark:text-[#ECE9DD] truncate">
                <HighlightedText text={item.title} indices={titleIndices} />
              </span>
              {item.subtitle && (
                <span className="block text-[11px] text-[#737669] dark:text-[#A8AB9D] truncate mt-0.5">
                  {item.subtitle}
                </span>
              )}
            </span>
            <span className="shrink-0 px-2 py-0.5 rounded-full bg-[#F0F1E7] dark:bg-[#2B3525] text-[10px] font-medium text-[#737669] dark:text-[#A8AB9D]">
              {item.tag}
            </span>
            {isSelected && (
              <ArrowRight className="w-3.5 h-3.5 text-[#292907] dark:text-[#ECE9DD] shrink-0" />
            )}
          </button>
        );
      })}

      <div className="px-3.5 py-2 bg-[#FAF9F5] dark:bg-[#181D14] border-t border-[#F0EFEA] dark:border-[#2D3527] flex items-center justify-between text-[10px] text-[#7A8272] dark:text-[#A8AB9D]">
        <span>Use <kbd className="px-1 py-0.5 bg-white dark:bg-black/40 rounded border border-[#E0DED4] dark:border-[#333A2E]">↑</kbd> <kbd className="px-1 py-0.5 bg-white dark:bg-black/40 rounded border border-[#E0DED4] dark:border-[#333A2E]">↓</kbd> to navigate</span>
        <span>Press <kbd className="px-1.5 py-0.5 bg-white dark:bg-black/40 rounded border border-[#E0DED4] dark:border-[#333A2E]">Enter</kbd> to select</span>
      </div>
    </div>
  );
}
