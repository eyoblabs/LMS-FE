"use client";

import React from "react";
import { cn } from "@/lib/utils";

const glassCard =
  "bg-white/70 dark:bg-[#182015]/70 backdrop-blur-sm border border-[#E8E6DC]/70 dark:border-[#2A3624]/60 rounded-2xl shadow-2xs";

export function CalendarSkeleton() {
  return (
    <div className="space-y-6 pb-12 animate-pulse" role="status" aria-label="Loading calendar">
      {/* 1. Header Shimmer */}
      <div className="space-y-1.5 mb-6">
        <div className="h-3 w-24 bg-[#E4E1D5] dark:bg-[#2A3425] rounded shimmer" />
        <div className="h-8 w-56 sm:w-72 bg-[#DDD9CC] dark:bg-[#323D2C] rounded-xl shimmer-medium" />
        <div className="h-3.5 w-64 sm:w-80 bg-[#E8E5DA] dark:bg-[#252E20] rounded shimmer" />
      </div>

      {/* 2. Bahire Hasab Banner Shimmer */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-[#F4F1E8]/70 dark:bg-[#1E261B]/70 border border-[#E5E1D3] dark:border-[#2F3A2B]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-[#E2DFD2] dark:bg-[#2D3828] shrink-0 shimmer" />
          <div className="space-y-1.5">
            <div className="h-4 w-36 bg-[#DDD9CC] dark:bg-[#323E2C] rounded shimmer-medium" />
            <div className="h-2.5 w-60 bg-[#E8E5DA] dark:bg-[#242E1F] rounded shimmer" />
          </div>
        </div>
        <div className="h-7 w-24 rounded-xl bg-[#E2DFD2] dark:bg-[#2D3828] shimmer" />
      </div>

      {/* 3. Toolbar Shimmer */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-[#182015] border border-[#E8E6DC] dark:border-[#2A3624]">
        <div className="flex items-center gap-3">
          <div className="h-8 w-18 rounded-xl bg-[#E8E5DA] dark:bg-[#2A3425] shimmer" />
          <div className="h-6 w-44 bg-[#DDD9CC] dark:bg-[#333E2B] rounded-lg shimmer-medium" />
        </div>
        <div className="flex items-center gap-2">
          <div className="h-7 w-24 rounded-xl bg-[#E8E5DA] dark:bg-[#2A3425] shimmer" />
          <div className="h-7 w-64 rounded-xl bg-[#F0EDE3] dark:bg-[#20281C] shimmer" />
        </div>
      </div>

      {/* 4. Dual Grid Shimmer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Month Grid Shimmer (8 cols) */}
        <div className={cn(glassCard, "lg:col-span-8 p-4 sm:p-6 space-y-3")}>
          <div className="grid grid-cols-7 gap-2 text-center pb-1">
            {[1, 2, 3, 4, 5, 6, 7].map((i) => (
              <div key={i} className="h-4 w-10 mx-auto rounded bg-[#E8E5DA] dark:bg-[#2A3425] shimmer" />
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
            {Array.from({ length: 35 }).map((_, i) => (
              <div
                key={i}
                className="min-h-[72px] sm:min-h-[82px] p-2 rounded-xl bg-[#FAF9F4]/70 dark:bg-[#1D251A]/70 border border-[#ECE9DE]/80 dark:border-[#2C3727]/80 flex flex-col justify-between"
              >
                <div className="flex justify-between">
                  <div className="h-4 w-4 rounded bg-[#DDD9CC] dark:bg-[#333E2B] shimmer" />
                  <div className="h-2.5 w-3 rounded bg-[#EBE8DC] dark:bg-[#242D1F] shimmer" />
                </div>
                {i % 4 === 0 && (
                  <div className="h-1.5 w-1.5 rounded-full bg-emerald-500/50" />
                )}
                {i % 6 === 0 && (
                  <div className="h-1.5 w-1.5 rounded-full bg-blue-500/50" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Daily Agenda Shimmer (4 cols) */}
        <div className={cn(glassCard, "lg:col-span-4 p-5 space-y-4")}>
          <div className="border-b border-[#EFECE2] dark:border-[#283322] pb-3 space-y-2">
            <div className="h-2.5 w-20 bg-[#E8E5DA] dark:bg-[#2A3425] rounded shimmer" />
            <div className="h-5 w-44 bg-[#DDD9CC] dark:bg-[#333E2B] rounded shimmer-medium" />
            <div className="h-3 w-28 bg-[#EBE8DC] dark:bg-[#242E1F] rounded shimmer" />
          </div>

          <div className="space-y-3 pt-1">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="p-3 rounded-xl border border-[#EBE8DC]/80 dark:border-[#2C3826]/80 bg-[#FAF9F4]/60 dark:bg-[#1D251A]/60 space-y-2"
              >
                <div className="h-3.5 w-3/4 bg-[#DDD9CC] dark:bg-[#323D2B] rounded shimmer" />
                <div className="flex justify-between items-center pt-1">
                  <div className="h-2.5 w-20 bg-[#EBE8DC] dark:bg-[#252E20] rounded shimmer" />
                  <div className="h-2.5 w-16 bg-[#EBE8DC] dark:bg-[#252E20] rounded shimmer" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <span className="sr-only">Loading calendar...</span>
    </div>
  );
}
