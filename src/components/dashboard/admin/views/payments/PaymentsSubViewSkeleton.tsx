"use client";

import React from "react";
import { useI18n } from "@/i18n";

interface PaymentsSubViewSkeletonProps {
  type?: "table" | "cards";
}

export function PaymentsSubViewSkeleton({ type = "table" }: PaymentsSubViewSkeletonProps) {
  const { t } = useI18n();

  if (type === "cards") {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" role="status" aria-label={t("adminPayments.loadingGateways")}>
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="p-5 rounded-2xl bg-white dark:bg-[#1E2419] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-sm space-y-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl shimmer-medium shrink-0" />
                <div className="space-y-1.5">
                  <div className="w-24 h-4 rounded shimmer-strong" />
                  <div className="w-16 h-2.5 rounded shimmer" />
                </div>
              </div>
              <div className="w-12 h-6 rounded-full shimmer" />
            </div>
            <div className="w-full h-10 rounded-lg shimmer" />
            <div className="pt-2 border-t border-[#E8E6DC]/60 dark:border-[#2A2F22]/60 flex justify-between">
              <div className="w-20 h-3 rounded shimmer" />
              <div className="w-16 h-3 rounded shimmer" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4" role="status" aria-label={t("adminPayments.loadingLedger")}>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3 bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] shadow-sm">
        <div className="w-72 h-8 rounded-lg shimmer" />
        <div className="w-36 h-4 rounded shimmer" />
      </div>

      <div className="bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] overflow-hidden shadow-sm">
        <div className="p-3.5 border-b border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0]/80 dark:bg-[#171D12]/80 flex gap-6">
          <div className="w-32 h-3.5 rounded shimmer" />
          <div className="w-24 h-3.5 rounded shimmer" />
          <div className="w-28 h-3.5 rounded shimmer" />
          <div className="w-20 h-3.5 rounded shimmer" />
          <div className="w-16 h-3.5 rounded shimmer ml-auto" />
        </div>
        <div className="divide-y divide-[#E8E6DC]/60 dark:divide-[#2A2F22]/60">
          {Array.from({ length: 5 }).map((_, idx) => (
            <div key={idx} className="p-3.5 flex items-center justify-between gap-4">
              <div className="space-y-1.5 min-w-[140px]">
                <div className={`h-3.5 rounded shimmer-medium ${idx % 2 === 0 ? "w-36" : "w-28"}`} />
                <div className="h-2.5 w-44 rounded shimmer" />
              </div>
              <div className="hidden sm:block h-5 w-16 rounded shimmer" />
              <div className="hidden md:block h-3.5 w-28 rounded shimmer" />
              <div className="h-4 w-16 rounded shimmer-strong" />
              <div className="h-6 w-20 rounded-full shimmer" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
