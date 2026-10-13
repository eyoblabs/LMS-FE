"use client";

import React from "react";
import { Inbox } from "lucide-react";
import { useGemgamiQueueStore } from "@/stores/gemgami/useGemgamiQueueStore";
import { ReviewQueueCard } from "./ReviewQueueCard";
import { ReviewQueueSkeleton } from "./ReviewQueueSkeleton";
import { useI18n } from "@/i18n";

export function ReviewQueueGrid() {
  const { t } = useI18n();
  const { items, isLoading } = useGemgamiQueueStore();

  if (isLoading) {
    return <ReviewQueueSkeleton />;
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] text-center space-y-3">
        <div className="w-12 h-12 rounded-2xl bg-[#FAF9F3] dark:bg-[#20271B] border border-[#E8E6DC] dark:border-[#2A2F22] flex items-center justify-center text-[#77796E] dark:text-[#A8AB9D]">
          <Inbox className="w-6 h-6" />
        </div>
        <div className="space-y-1">
          <h3 className="text-sm font-bold font-bricolage text-[#292907] dark:text-[#ECE9DD]">
            {t("gemgamiQueue.emptyQueueTitle")}
          </h3>
          <p className="text-xs text-[#77796E] dark:text-[#A8AB9D] max-w-sm">
            {t("gemgamiQueue.emptyQueueDesc")}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {items.map((item) => (
        <ReviewQueueCard key={item.id} item={item} />
      ))}
    </div>
  );
}
