"use client";

import React from "react";
import { Search } from "lucide-react";
import { useGemgamiQueueStore } from "@/stores/gemgami/useGemgamiQueueStore";
import { ModerationContentType } from "@/types/gemgami/queue";
import { useI18n, TranslationKey } from "@/i18n";
import { cn } from "@/lib/utils";

interface CategoryChip {
  id: ModerationContentType;
  labelKey: TranslationKey;
}

const CATEGORIES: CategoryChip[] = [
  { id: "all", labelKey: "gemgamiQueue.filterAll" },
  { id: "course", labelKey: "gemgamiQueue.filterCourses" },
  { id: "lesson", labelKey: "gemgamiQueue.filterLessons" },
  { id: "module", labelKey: "gemgamiQueue.filterModules" },
  { id: "assignment", labelKey: "gemgamiQueue.filterAssignments" },
  { id: "quiz", labelKey: "gemgamiQueue.filterQuizzes" },
  { id: "manuscript", labelKey: "gemgamiQueue.filterManuscripts" },
];

export function ReviewQueueFilters() {
  const { t } = useI18n();
  const {
    counts,
    selectedCategory,
    setCategory,
    searchQuery,
    setSearch,
    ordering,
    setOrdering,
  } = useGemgamiQueueStore();

  return (
    <div className="space-y-4">
      {/* Search and Sort Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#77796E] dark:text-[#A8AB9D]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("gemgamiQueue.searchPlaceholder")}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] text-xs text-[#292907] dark:text-[#ECE9DD] placeholder-[#77796E] focus:outline-none focus:ring-1 focus:ring-[#30402C] dark:focus:ring-[#D9A441] shadow-2xs transition-all"
          />
        </div>

        {/* Sort Select */}
        <div className="flex items-center gap-2">
          <label htmlFor="queue-sort" className="sr-only">
            {t("gemgamiQueue.sortNewest")}
          </label>
          <select
            id="queue-sort"
            value={ordering}
            onChange={(e) => setOrdering(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] text-xs font-medium text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-1 focus:ring-[#30402C] dark:focus:ring-[#D9A441] shadow-2xs transition-all cursor-pointer"
          >
            <option value="-created_at">{t("gemgamiQueue.sortNewest")}</option>
            <option value="created_at">{t("gemgamiQueue.sortOldest")}</option>
            <option value="-is_urgent,-created_at">{t("gemgamiQueue.sortUrgent")}</option>
          </select>
        </div>
      </div>

      {/* Category Filter Chips Row */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat.id;
          const count = counts[cat.id] ?? 0;

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={cn(
                "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0 shadow-2xs",
                isActive
                  ? "bg-[#30402C] text-white ring-1 ring-[#30402C]"
                  : "bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] text-[#38452E] dark:text-[#C9CCBB] hover:bg-[#FAF9F3] dark:hover:bg-[#20271B]"
              )}
            >
              <span>{t(cat.labelKey)}</span>
              <span
                className={cn(
                  "px-1.5 py-0.2 rounded-full text-[10px] font-bold min-w-4 text-center",
                  isActive
                    ? "bg-[#D9A441] text-[#292907]"
                    : "bg-[#F2EFE8] dark:bg-[#283222] text-[#77796E] dark:text-[#A8AB9D]"
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
