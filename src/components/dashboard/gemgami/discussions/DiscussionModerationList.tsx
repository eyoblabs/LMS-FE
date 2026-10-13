"use client";

import React, { useEffect } from "react";
import { useGemgamiDiscussionsStore } from "@/stores/gemgami/useGemgamiDiscussionsStore";
import { DiscussionFilter } from "@/types/gemgami/discussions";
import { DiscussionItemCard } from "./DiscussionItemCard";
import { useI18n } from "@/i18n";
import { cn } from "@/lib/utils";
import { Search, MessageSquareOff } from "lucide-react";

export function DiscussionModerationList() {
  const { t } = useI18n();
  const discussions = useGemgamiDiscussionsStore((s) => s.discussions);
  const isLoading = useGemgamiDiscussionsStore((s) => s.isLoading);
  const filter = useGemgamiDiscussionsStore((s) => s.filter);
  const searchQuery = useGemgamiDiscussionsStore((s) => s.searchQuery);
  const counts = useGemgamiDiscussionsStore((s) => s.counts);
  const fetchDiscussions = useGemgamiDiscussionsStore((s) => s.fetchDiscussions);
  const setFilter = useGemgamiDiscussionsStore((s) => s.setFilter);
  const setSearchQuery = useGemgamiDiscussionsStore((s) => s.setSearchQuery);

  useEffect(() => {
    fetchDiscussions();
  }, [fetchDiscussions]);

  const tabs: { key: DiscussionFilter; label: string; count: number }[] = [
    { key: "all", label: t("gemgamiDiscussions.tabAll"), count: counts.all },
    { key: "reported", label: t("gemgamiDiscussions.tabReported"), count: counts.reported },
    { key: "locked", label: t("gemgamiDiscussions.tabLocked"), count: counts.locked },
    { key: "under_review", label: t("gemgamiDiscussions.tabUnderReview"), count: counts.underReview },
    { key: "resolved", label: t("gemgamiDiscussions.tabResolved"), count: counts.resolved },
  ];

  return (
    <div className="space-y-4">
      {/* Controls row: Filter tabs & search input */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {tabs.map((tab) => {
            const isActive = filter === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setFilter(tab.key)}
                className={cn(
                  "px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5",
                  isActive
                    ? "bg-[#30402C] text-white shadow-xs"
                    : "bg-white dark:bg-[#1A2318] text-[#77796E] dark:text-[#A8AB9D] hover:bg-black/5 border border-[#E8E6DC] dark:border-[#2A2F22]"
                )}
              >
                <span>{tab.label}</span>
                <span
                  className={cn(
                    "px-1.5 py-0.2 rounded-full text-[10px] font-bold",
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-[#FAF9F5] dark:bg-[#202B1E] text-[#77796E] dark:text-[#A8AB9D]"
                  )}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative min-w-[260px]">
          <Search className="w-4 h-4 text-[#77796E] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t("gemgamiDiscussions.searchPlaceholder")}
            className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] bg-white dark:bg-[#1A2318] text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-2 focus:ring-[#30402C]"
          />
        </div>
      </div>

      {/* List content / Glass shimmer skeleton */}
      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="p-4 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] space-y-3 animate-pulse"
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-black/5 dark:bg-white/5" />
                <div className="h-3 w-28 bg-black/5 dark:bg-white/5 rounded" />
              </div>
              <div className="h-4 w-3/4 bg-black/5 dark:bg-white/5 rounded" />
              <div className="h-3 w-full bg-black/5 dark:bg-white/5 rounded" />
            </div>
          ))}
        </div>
      ) : discussions.length === 0 ? (
        <div className="py-16 text-center rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] p-8 space-y-2">
          <MessageSquareOff className="w-8 h-8 text-[#77796E] mx-auto opacity-50" />
          <p className="text-xs text-[#77796E] dark:text-[#A8AB9D] font-medium">
            {t("gemgamiDiscussions.emptyState")}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {discussions.map((item) => (
            <DiscussionItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
