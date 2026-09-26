"use client";

import React from "react";
import { useI18n } from "@/i18n";

export function CourseSkeleton() {
  const { t } = useI18n();

  return (
    <div
      className="space-y-5 font-manrope"
      role="status"
      aria-label={t("adminCourses.loadingOversight")}
    >
      {/* Top Header Skeleton */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-64 h-7 rounded-lg shimmer-strong" />
            <div className="w-28 h-5 rounded-full shimmer" />
          </div>
          <div className="w-80 h-3.5 rounded shimmer mt-1.5" />
        </div>
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl shimmer" />
          <div className="w-32 h-9 rounded-xl shimmer-medium" />
        </div>
      </div>

      {/* KPI Stats Skeleton */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="p-3.5 rounded-2xl bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs flex flex-col justify-between"
          >
            <div className="flex items-start justify-between">
              <div className="w-16 h-3 rounded shimmer" />
              <div className="w-7 h-7 rounded-lg shimmer shrink-0" />
            </div>
            <div className="mt-2 space-y-1">
              <div className="w-12 h-6 rounded shimmer-strong" />
              <div className="w-20 h-2.5 rounded shimmer" />
            </div>
          </div>
        ))}
      </div>

      {/* Toolbar Skeleton */}
      <div className="p-3.5 rounded-2xl bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs space-y-3">
        <div className="flex justify-between gap-3">
          <div className="w-72 h-9 rounded-xl shimmer" />
          <div className="flex gap-2">
            <div className="w-28 h-8 rounded-xl shimmer" />
            <div className="w-16 h-8 rounded-xl shimmer" />
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-[#EBE8DC]/60 dark:border-[#2C3826]/60">
          <div className="flex gap-1.5">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="w-20 h-7 rounded-xl shimmer" />
            ))}
          </div>
          <div className="flex gap-2">
            <div className="w-28 h-7 rounded-xl shimmer" />
            <div className="w-24 h-7 rounded-xl shimmer" />
          </div>
        </div>
      </div>

      {/* Table Skeleton */}
      <div className="bg-white dark:bg-[#1A2217] rounded-2xl border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs overflow-hidden">
        <div className="p-4 border-b border-[#EBE8DC] dark:border-[#2C3826] bg-[#F8F7F0]/60 dark:bg-[#141B12]/60 flex gap-6">
          <div className="w-40 h-3 rounded shimmer" />
          <div className="w-24 h-3 rounded shimmer" />
          <div className="w-24 h-3 rounded shimmer" />
          <div className="w-24 h-3 rounded shimmer" />
        </div>
        <div className="divide-y divide-[#EBE8DC] dark:divide-[#2C3826]">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl shimmer-medium shrink-0" />
                <div className="space-y-1.5">
                  <div className={`h-4 rounded shimmer-strong ${i % 2 === 0 ? "w-48" : "w-40"}`} />
                  <div className="w-28 h-2.5 rounded shimmer" />
                </div>
              </div>
              <div className="w-20 h-5 rounded-full shimmer" />
              <div className="w-24 h-3 rounded shimmer" />
              <div className="w-16 h-3 rounded shimmer" />
              <div className="w-8 h-8 rounded-lg shimmer shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
