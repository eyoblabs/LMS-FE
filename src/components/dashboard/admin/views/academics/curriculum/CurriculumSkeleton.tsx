"use client";

import React from "react";
import { useI18n } from "@/i18n";

export function CurriculumSkeleton() {
  const { t } = useI18n();

  return (
      <div className="space-y-5 font-manrope" role="status" aria-label={t("adminCurriculum.loadingLabel")}>
      {/* Top Header Skeleton */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-60 h-7 rounded-lg shimmer-strong" />
            <div className="w-24 h-5 rounded-full shimmer" />
          </div>
          <div className="w-80 h-3.5 rounded shimmer mt-1.5" />
        </div>
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl shimmer" />
          <div className="w-28 h-9 rounded-xl shimmer" />
          <div className="w-36 h-9 rounded-xl shimmer-medium" />
        </div>
      </div>

      {/* KPI Stats Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="p-4 rounded-2xl bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs"
          >
            <div className="flex items-start justify-between">
              <div className="space-y-2 flex-1">
                <div className="w-24 h-3 rounded shimmer" />
                <div className="w-16 h-6 rounded shimmer-medium" />
                <div className="w-32 h-2.5 rounded shimmer" />
              </div>
              <div className="w-10 h-10 rounded-xl shimmer shrink-0" />
            </div>
          </div>
        ))}
      </div>

      {/* Toolbar Skeleton */}
      <div className="p-4 rounded-2xl bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs space-y-3">
        <div className="w-full h-10 rounded-xl shimmer" />
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap gap-1.5">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="w-24 h-7 rounded-lg shimmer" />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <div className="w-24 h-8 rounded-xl shimmer" />
            <div className="w-24 h-8 rounded-xl shimmer" />
            <div className="w-16 h-8 rounded-xl shimmer" />
          </div>
        </div>
      </div>

      {/* Cards Skeleton Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="p-5 rounded-2xl bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs space-y-4"
          >
            <div className="flex justify-between items-start">
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center gap-2">
                  <div className="w-24 h-4 rounded shimmer" />
                  <div className="w-20 h-4 rounded-full shimmer" />
                </div>
                <div className={`h-5 rounded shimmer-strong ${i % 2 === 0 ? "w-52" : "w-40"}`} />
                <div className="w-36 h-3 rounded shimmer" />
                <div className="w-5/6 h-3 rounded shimmer mt-1" />
              </div>
              <div className="w-16 h-6 rounded-full shimmer shrink-0" />
            </div>

            <div className="grid grid-cols-3 gap-2 py-3 border-y border-[#F0EFEA] dark:border-[#2A3424]">
              <div className="h-10 rounded-xl shimmer" />
              <div className="h-10 rounded-xl shimmer" />
              <div className="h-10 rounded-xl shimmer" />
            </div>

            <div className="flex flex-wrap gap-1">
              {[1, 2, 3].map((j) => (
                <div key={j} className="w-20 h-5 rounded shimmer" />
              ))}
            </div>

            <div className="flex justify-between items-center pt-2 border-t border-[#F0EFEA] dark:border-[#2A3424]">
              <div className="w-28 h-3.5 rounded shimmer" />
              <div className="flex items-center gap-1.5">
                <div className="w-7 h-7 rounded-lg shimmer" />
                <div className="w-7 h-7 rounded-lg shimmer" />
                <div className="w-7 h-7 rounded-lg shimmer" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
