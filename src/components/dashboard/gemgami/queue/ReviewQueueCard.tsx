"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { ReviewQueueItem } from "@/types/gemgami/queue";
import { useGemgamiQueueStore } from "@/stores/gemgami/useGemgamiQueueStore";
import { useI18n } from "@/i18n";
import { cn } from "@/lib/utils";

interface ReviewQueueCardProps {
  item: ReviewQueueItem;
}

function formatRelativeTime(dateStr: string): string {
  try {
    const d = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - d.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);

    if (diffMins < 60) return `${diffMins || 1}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
  } catch {
    return dateStr;
  }
}

export function ReviewQueueCard({ item }: ReviewQueueCardProps) {
  const { t } = useI18n();
  const router = useRouter();
  const { claimItem, isClaiming } = useGemgamiQueueStore();

  const handleStartReview = async () => {
    if (item.status === "pending") {
      await claimItem(item.id);
    }
    router.push(`/dashboard/gemgami/review?id=${item.id}`);
  };

  const initials = item.requesterName
    ? item.requesterName
        .split(" ")
        .map((p) => p[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "S";

  const isUnderReview = item.status === "under_review";

  return (
    <div className="p-5 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between space-y-4">
      {/* Top Meta Row */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#FAF9F3] dark:bg-[#20271B] text-[#556B3A] dark:text-[#93A085] border border-[#E8E6DC] dark:border-[#2F3C28]">
            {item.contentTypeName}
          </span>

          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#77796E] dark:text-[#A8AB9D]">
            <span
              className={cn(
                "w-2 h-2 rounded-full",
                isUnderReview ? "bg-[#2563EB]" : "bg-[#E08736]"
              )}
            />
            {isUnderReview
              ? t("gemgamiQueue.statusUnderReview")
              : t("gemgamiQueue.statusPending")}
          </span>

          {item.isUrgent && (
            <span className="px-1.5 py-0.2 rounded text-[10px] font-bold bg-[#FDF2F0] text-[#C84B31] border border-[#F5C2B8]">
              {t("gemgamiQueue.badgeUrgent")}
            </span>
          )}
        </div>

        <span className="text-[11px] text-[#77796E] dark:text-[#A8AB9D] shrink-0">
          {formatRelativeTime(item.createdAt)}
        </span>
      </div>

      {/* Content Title */}
      <h3 className="text-base font-bold font-bricolage text-[#292907] dark:text-[#ECE9DD] line-clamp-2 leading-snug">
        {item.title}
      </h3>

      {/* Submitter and Domain */}
      <div className="flex items-center gap-2 pt-1 border-t border-[#F2EFE8] dark:border-[#252E20]">
        <div className="w-6 h-6 rounded-full bg-[#EAE8DE] dark:bg-[#283222] text-[#30402C] dark:text-[#D9A441] flex items-center justify-center text-[10px] font-bold shrink-0">
          {initials}
        </div>
        <p className="text-xs text-[#77796E] dark:text-[#A8AB9D] truncate">
          <span className="font-semibold text-[#292907] dark:text-[#ECE9DD]">
            {item.requesterName}
          </span>{" "}
          · {item.category}
        </p>
      </div>

      {/* Bottom Actions */}
      <div className="flex items-center gap-2 pt-2">
        <button
          type="button"
          disabled={isClaiming}
          onClick={handleStartReview}
          className={cn(
            "flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all text-center cursor-pointer shadow-2xs",
            isUnderReview
              ? "bg-[#D9A441] hover:bg-[#c99534] text-[#292907]"
              : "bg-[#30402C] hover:bg-[#253222] text-white"
          )}
        >
          {isUnderReview
            ? t("gemgamiQueue.btnContinueReview")
            : t("gemgamiQueue.btnStartReview")}
        </button>

        <button
          type="button"
          onClick={() => router.push(`/dashboard/gemgami/review?id=${item.id}&view=details`)}
          className="py-2 px-3.5 rounded-xl text-xs font-semibold border border-[#E8E6DC] dark:border-[#2A2F22] text-[#292907] dark:text-[#ECE9DD] hover:bg-[#FAF9F3] dark:hover:bg-[#20271B] transition-colors cursor-pointer"
        >
          Details
        </button>
      </div>
    </div>
  );
}
