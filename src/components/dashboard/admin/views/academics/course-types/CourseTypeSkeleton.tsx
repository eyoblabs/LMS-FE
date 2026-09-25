"use client";

import React from "react";

export function CourseTypeSkeleton() {
  return (
    <div className="space-y-6 font-manrope animate-in fade-in duration-300">
      {/* Header Skeleton */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="h-7 w-48 rounded-xl bg-[#EBE8DC] dark:bg-[#253320] animate-pulse" />
          <div className="h-4 w-72 rounded-lg bg-[#EBE8DC]/70 dark:bg-[#253320]/70 animate-pulse" />
        </div>
        <div className="flex gap-2">
          <div className="h-9 w-24 rounded-xl bg-[#EBE8DC] dark:bg-[#253320] animate-pulse" />
          <div className="h-9 w-28 rounded-xl bg-[#EBE8DC] dark:bg-[#253320] animate-pulse" />
        </div>
      </div>

      {/* Stats Cards Skeleton */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="p-4 rounded-2xl bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs relative overflow-hidden"
          >
            <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.8s_infinite] bg-linear-to-r from-transparent via-white/40 dark:via-white/5 to-transparent" />
            <div className="flex items-center justify-between mb-3">
              <div className="h-3 w-24 rounded-md bg-[#EBE8DC] dark:bg-[#253320] animate-pulse" />
              <div className="w-8 h-8 rounded-xl bg-[#EBE8DC] dark:bg-[#253320] animate-pulse" />
            </div>
            <div className="h-7 w-16 rounded-lg bg-[#EBE8DC] dark:bg-[#253320] animate-pulse mb-1.5" />
            <div className="h-3 w-28 rounded-md bg-[#EBE8DC]/60 dark:bg-[#253320]/60 animate-pulse" />
          </div>
        ))}
      </div>

      {/* Toolbar Skeleton */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3 rounded-2xl bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826]">
        <div className="h-9 w-full sm:w-72 rounded-xl bg-[#EBE8DC] dark:bg-[#253320] animate-pulse" />
        <div className="flex gap-2 w-full sm:w-auto justify-end">
          <div className="h-9 w-44 rounded-xl bg-[#EBE8DC] dark:bg-[#253320] animate-pulse" />
          <div className="h-9 w-32 rounded-xl bg-[#EBE8DC] dark:bg-[#253320] animate-pulse" />
        </div>
      </div>

      {/* Cards Shimmer Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="p-5 rounded-2xl bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs relative overflow-hidden space-y-4"
          >
            <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.8s_infinite] bg-linear-to-r from-transparent via-white/50 dark:via-white/5 to-transparent" />
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#EBE8DC] dark:bg-[#253320] animate-pulse" />
                <div className="space-y-1.5">
                  <div className="h-4 w-32 rounded-md bg-[#EBE8DC] dark:bg-[#253320] animate-pulse" />
                  <div className="h-3 w-20 rounded-md bg-[#EBE8DC]/70 dark:bg-[#253320]/70 animate-pulse" />
                </div>
              </div>
              <div className="h-5 w-14 rounded-full bg-[#EBE8DC] dark:bg-[#253320] animate-pulse" />
            </div>
            <div className="h-8 w-full rounded-lg bg-[#EBE8DC]/50 dark:bg-[#253320]/50 animate-pulse" />
            <div className="pt-3 border-t border-[#F0EFEA] dark:border-[#2C3826] flex items-center justify-between">
              <div className="h-4 w-24 rounded-md bg-[#EBE8DC] dark:bg-[#253320] animate-pulse" />
              <div className="h-4 w-16 rounded-md bg-[#EBE8DC] dark:bg-[#253320] animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
