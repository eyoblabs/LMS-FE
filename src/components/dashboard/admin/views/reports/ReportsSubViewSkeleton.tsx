"use client";

import React from "react";
import { useI18n } from "@/i18n";

export function ReportsSubViewSkeleton() {
  const { t } = useI18n();

  return (
    <div className="bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] overflow-hidden shadow-sm" role="status" aria-label={t("adminReports.loadingLabel")}>
      <div className="p-4 border-b border-[#E8E6DC] dark:border-[#2A2F22] flex items-center justify-between">
        <div className="space-y-1.5">
          <div className="w-44 h-4 rounded shimmer-strong" />
          <div className="w-72 h-3 rounded shimmer" />
        </div>
        <div className="w-28 h-6 rounded-full shimmer" />
      </div>

      <div className="p-4 space-y-4">
        <div className="flex gap-4 border-b border-[#E8E6DC]/60 dark:border-[#2A2F22]/60 pb-3">
          <div className="w-32 h-3.5 rounded shimmer" />
          <div className="w-24 h-3.5 rounded shimmer" />
          <div className="w-28 h-3.5 rounded shimmer" />
          <div className="w-20 h-3.5 rounded shimmer" />
          <div className="w-24 h-3.5 rounded shimmer ml-auto" />
        </div>
        <div className="divide-y divide-[#E8E6DC]/60 dark:divide-[#2A2F22]/60">
          {Array.from({ length: 5 }).map((_, idx) => (
            <div key={idx} className="py-3 flex items-center justify-between gap-4">
              <div className="space-y-1 min-w-[140px]">
                <div className={`h-3.5 rounded shimmer-medium ${idx % 2 === 0 ? "w-36" : "w-28"}`} />
                <div className="h-2.5 w-40 rounded shimmer" />
              </div>
              <div className="hidden sm:block h-3.5 w-24 rounded shimmer" />
              <div className="hidden md:block h-3.5 w-20 rounded shimmer" />
              <div className="h-4 w-16 rounded shimmer-strong" />
              <div className="w-28 h-2 rounded-full shimmer" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
