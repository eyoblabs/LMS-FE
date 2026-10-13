"use client";

import React from "react";
import Link from "next/link";
import { Inbox } from "lucide-react";
import { GemgamiSubmissionItem } from "@/types/gemgami/dashboard";
import { SubmissionItemRow } from "./SubmissionItemRow";
import { useI18n } from "@/i18n";

interface TodaySubmissionsListProps {
  items: GemgamiSubmissionItem[];
  isLoading?: boolean;
}

export function TodaySubmissionsList({
  items,
  isLoading = false,
}: TodaySubmissionsListProps) {
  const { t } = useI18n();

  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-2xs space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold font-bricolage text-[#292907] dark:text-[#ECE9DD]">
            {t("gemgamiDashboard.todaySubmissionsTitle")}
          </h2>
          <p className="text-xs text-[#77796E] dark:text-[#A8AB9D] mt-0.5">
            {items.length} {t("gemgamiDashboard.submittedToday")}
          </p>
        </div>

        <Link
          href="/dashboard/gemgami/queue"
          className="text-xs font-semibold text-[#8C6D1F] dark:text-[#D9A441] hover:underline transition-all"
        >
          {t("gemgamiDashboard.viewAllQueue")} →
        </Link>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="flex items-center justify-between p-3 rounded-xl border border-[#F2EFE8] dark:border-[#252E20]"
            >
              <div className="flex items-center gap-3 flex-1">
                <div className="w-2.5 h-2.5 rounded-full shimmer" />
                <div className="space-y-2 flex-1">
                  <div className="h-3.5 w-48 rounded shimmer-medium" />
                  <div className="h-2.5 w-32 rounded shimmer" />
                </div>
              </div>
              <div className="flex gap-2">
                <div className="h-5 w-16 rounded-full shimmer" />
                <div className="h-5 w-20 rounded-full shimmer-medium" />
              </div>
            </div>
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="py-10 text-center space-y-2">
          <div className="w-10 h-10 rounded-full bg-[#FAF9F3] dark:bg-[#20271B] border border-[#E8E6DC] dark:border-[#2A2F22] mx-auto flex items-center justify-center text-[#77796E]">
            <Inbox className="w-5 h-5" />
          </div>
          <p className="text-xs font-semibold text-[#77796E] dark:text-[#A8AB9D]">
            {t("gemgamiDashboard.noPending")}
          </p>
        </div>
      ) : (
        <div className="divide-y divide-[#F2EFE8] dark:divide-[#252E20]">
          {items.map((item) => (
            <SubmissionItemRow key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
