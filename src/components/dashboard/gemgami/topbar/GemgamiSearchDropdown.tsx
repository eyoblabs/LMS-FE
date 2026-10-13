"use client";

import React from "react";
import { Inbox, BookOpen, Compass, ShieldCheck, CornerDownLeft } from "lucide-react";
import { GemgamiSearchKind, GemgamiSearchRecord } from "@/lib/search/gemgamiSearch";
import { useI18n } from "@/i18n";

const KIND_ICONS: Record<GemgamiSearchKind, React.ReactNode> = {
  queue: <Inbox className="w-3.5 h-3.5 text-[#30402C] dark:text-[#9EA596]" />,
  manuscript: <BookOpen className="w-3.5 h-3.5 text-[#D9A441]" />,
  navigation: <Compass className="w-3.5 h-3.5 text-[#556B3A] dark:text-[#A8AB9D]" />,
  moderation: <ShieldCheck className="w-3.5 h-3.5 text-[#8C6D1F]" />,
};

interface GemgamiSearchDropdownProps {
  results: GemgamiSearchRecord[];
  safeActiveIndex: number;
  trimmedQuery: string;
  itemRefs: React.MutableRefObject<(HTMLButtonElement | null)[]>;
  onSelect: (record: GemgamiSearchRecord) => void;
  onSetActiveIndex: (index: number) => void;
}

export function GemgamiSearchDropdown({
  results,
  safeActiveIndex,
  trimmedQuery,
  itemRefs,
  onSelect,
  onSetActiveIndex,
}: GemgamiSearchDropdownProps) {
  const { t } = useI18n();

  if (results.length === 0) {
    return (
      <div className="absolute left-0 right-0 top-[calc(100%+8px)] bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#333A2E] rounded-xl shadow-lg z-50 px-4 py-6 text-center">
        <p className="text-xs font-medium text-[#737669] dark:text-[#A8AB9D]">
          {t("search.noResultsFor", { query: trimmedQuery })}
        </p>
        <p className="mt-1 text-[10px] text-gray-400 dark:text-[#7A8272]">
          {t("search.tryDifferentKeyword")}
        </p>
      </div>
    );
  }

  return (
    <div
      id="gemgami-search-dropdown"
      role="listbox"
      aria-label="Search results"
      className="absolute left-0 right-0 top-[calc(100%+8px)] bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#333A2E] rounded-xl shadow-lg z-50 max-h-96 overflow-y-auto py-1.5 scrollbar-thin"
    >
      {results.map((record, index) => {
        const isSelected = index === safeActiveIndex;
        return (
          <button
            key={record.id}
            ref={(el) => {
              itemRefs.current[index] = el;
            }}
            type="button"
            role="option"
            aria-selected={isSelected}
            onMouseEnter={() => onSetActiveIndex(index)}
            onClick={() => onSelect(record)}
            className={`w-full flex items-center gap-3 px-4 py-2 text-left transition-colors cursor-pointer ${
              isSelected
                ? "bg-[#F5F4EE] dark:bg-[#242B1F]"
                : "bg-transparent hover:bg-[#FAF9F3] dark:hover:bg-[#20271B]"
            }`}
          >
            <span className="shrink-0 w-7 h-7 rounded-lg bg-[#F0F1E7] dark:bg-[#2A3424] flex items-center justify-center">
              {KIND_ICONS[record.kind]}
            </span>

            <span className="flex-1 min-w-0">
              <span className="block text-xs font-semibold text-[#292907] dark:text-[#ECE9DD] truncate">
                {record.title}
              </span>
              <span className="block text-[10px] text-[#737669] dark:text-[#A8AB9D] truncate">
                {record.subtitle}
              </span>
            </span>

            <span className="shrink-0 px-2 py-0.5 rounded-full bg-[#EAE8DE] dark:bg-[#2E3628] text-[9px] font-semibold text-[#5A6B52] dark:text-[#C5CCBD]">
              {record.tag}
            </span>

            {isSelected && (
              <CornerDownLeft className="shrink-0 w-3 h-3 text-[#77796E] dark:text-[#A8AB9D]" />
            )}
          </button>
        );
      })}
    </div>
  );
}
