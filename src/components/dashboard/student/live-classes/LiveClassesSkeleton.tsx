"use client";

import React from "react";
import { cn } from "@/lib/utils";

const glassCard =
  "bg-white/70 dark:bg-[#182015]/70 backdrop-blur-sm border border-[#E8E6DC]/70 dark:border-[#2A3624]/60 rounded-xl shadow-2xs";

export function LiveClassesSkeleton() {
  return (
    <div className="space-y-7 pb-16 animate-pulse" role="status" aria-label="Loading live classes">
      {/* Header Shimmer */}
      <div className="space-y-1">
        <div className="h-7 w-48 bg-[#DDD9CC] dark:bg-[#323D2C] rounded-lg shimmer-medium" />
        <div className="h-3.5 w-72 sm:w-96 bg-[#E8E5DA] dark:bg-[#252E20] rounded shimmer" />
      </div>

      {/* 3 Stats Cards Shimmer */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className={cn(glassCard, "p-4 sm:p-5 space-y-2")}>
            <div className="h-2.5 w-24 bg-[#E8E5DA] dark:bg-[#2A3425] rounded shimmer" />
            <div className="h-7 w-16 bg-[#DDD9CC] dark:bg-[#323D2C] rounded shimmer-medium" />
          </div>
        ))}
      </div>

      {/* Tabs Shimmer */}
      <div className="h-10 w-72 rounded-xl bg-[#F0EDE3] dark:bg-[#20281C] shimmer" />

      {/* Class Cards Shimmer */}
      <div className="space-y-4">
        {[1, 2].map((i) => (
          <div key={i} className={cn(glassCard, "p-5 sm:p-6 space-y-4")}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-2">
                <div className="h-3 w-28 bg-[#E8E5DA] dark:bg-[#2A3425] rounded shimmer" />
                <div className="h-5 w-64 bg-[#DDD9CC] dark:bg-[#333E2B] rounded shimmer-medium" />
                <div className="h-3 w-40 bg-[#EBE8DC] dark:bg-[#242E1F] rounded shimmer" />
              </div>
              <div className="h-6 w-24 rounded-full bg-[#E8E5DA] dark:bg-[#2A3425] shimmer" />
            </div>

            <div className="pt-3 border-t border-[#EFECE2]/70 dark:border-[#283322]/70 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-4">
                <div className="h-3 w-28 bg-[#E8E5DA] dark:bg-[#252E20] rounded shimmer" />
                <div className="h-3 w-20 bg-[#E8E5DA] dark:bg-[#252E20] rounded shimmer" />
              </div>
              <div className="h-9 w-28 rounded-lg bg-[#DDD9CC] dark:bg-[#323D2C] shimmer-medium" />
            </div>
          </div>
        ))}
      </div>

      {/* Attendance Banner Shimmer */}
      <div className="h-20 w-full rounded-2xl bg-[#2C3E26]/80 dark:bg-[#1C2918] shimmer" />
      <span className="sr-only">Loading scheduled live classes...</span>
    </div>
  );
}
