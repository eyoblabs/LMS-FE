"use client";

import React, { useEffect } from "react";
import { useGemgamiQueueStore } from "@/stores/gemgami/useGemgamiQueueStore";
import { ReviewQueueFilters } from "@/components/dashboard/gemgami/queue/ReviewQueueFilters";
import { ReviewQueueGrid } from "@/components/dashboard/gemgami/queue/ReviewQueueGrid";
import { useI18n } from "@/i18n";

export default function GemgamiQueuePage() {
  const { t } = useI18n();
  const { totalCount, fetchQueue, fetchCounts } = useGemgamiQueueStore();

  useEffect(() => {
    fetchQueue();
    fetchCounts();
  }, [fetchQueue, fetchCounts]);

  return (
    <div className="space-y-6 pb-12">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-2xs">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#292907] dark:text-[#ECE9DD]">
              {t("gemgamiQueue.pageTitle")}
            </h1>
            {totalCount > 0 && (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#D9A441] text-[#292907]">
                {totalCount}
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-[#77796E] dark:text-[#A8AB9D] mt-1">
            {t("gemgamiQueue.pageSubtitle")}
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <ReviewQueueFilters />

      {/* Submissions Card Grid */}
      <ReviewQueueGrid />
    </div>
  );
}
