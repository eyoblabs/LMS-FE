"use client";

import React from "react";
import { cn } from "@/lib/utils";

const glassCard =
  "bg-white/70 dark:bg-[#182015]/70 backdrop-blur-sm border border-[#E8E6DC]/70 dark:border-[#2A3624]/60 rounded-2xl shadow-2xs";

export function ProgramSkeleton() {
  return (
    <div className="space-y-6 pb-12 animate-pulse" role="status" aria-label="Loading program details">
      {/* 1. Header Shimmer */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-2">
          <div className="h-3 w-28 bg-[#E6E4D9] dark:bg-[#2A3324] rounded-md shimmer" />
          <div className="h-8 sm:h-9 w-64 sm:w-80 bg-[#E0DDCF] dark:bg-[#333E2B] rounded-xl shimmer-medium" />
          <div className="h-3.5 w-72 sm:w-96 bg-[#EBE9DF] dark:bg-[#252E20] rounded-md shimmer" />
        </div>
        <div className="h-7 w-24 bg-[#E2E0D4] dark:bg-[#2E3827] rounded-full shimmer" />
      </div>

      {/* 2. Hero Progress Banner Shimmer */}
      <div className="rounded-2xl bg-[#2C3E26] dark:bg-[#1C2918] p-6 sm:p-7 shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-baseline gap-3">
              <div className="h-9 w-20 bg-white/20 rounded-lg shimmer" />
              <div className="h-3.5 w-32 bg-white/15 rounded-md shimmer" />
            </div>
            <div className="w-full max-w-md h-2 rounded-full bg-white/15 overflow-hidden">
              <div className="h-full w-1/3 bg-white/30 rounded-full shimmer" />
            </div>
            <div className="flex items-center gap-8 sm:gap-12 pt-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="space-y-1.5">
                  <div className="h-5 w-12 bg-white/20 rounded shimmer" />
                  <div className="h-2.5 w-16 bg-white/10 rounded shimmer" />
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5 bg-white/10 dark:bg-black/20 rounded-xl p-4 space-y-3">
            <div className="h-3 w-28 bg-white/15 rounded shimmer" />
            <div className="h-4 w-48 bg-white/25 rounded shimmer" />
            <div className="h-1.5 w-full bg-white/15 rounded-full" />
          </div>
        </div>
      </div>

      {/* 3. Curriculum Progression Shimmer */}
      <div className={cn(glassCard, "p-6 sm:p-7 space-y-6")}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="h-5 w-44 bg-[#E0DDCF] dark:bg-[#333E2B] rounded-lg shimmer-medium" />
            <div className="h-3 w-64 bg-[#EBE9DF] dark:bg-[#252E20] rounded-md shimmer" />
          </div>
          <div className="h-8 w-32 bg-[#E2E0D4] dark:bg-[#2E3827] rounded-xl shimmer" />
        </div>

        {/* Milestone Steps Shimmer */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="p-4 rounded-xl border border-[#E8E6DC]/80 dark:border-[#2F3A2A]/80 bg-[#FAF9F2]/60 dark:bg-[#1D251A]/60 space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="h-6 w-6 rounded-full bg-[#E2E0D4] dark:bg-[#2E3827] shimmer" />
                <div className="h-4 w-12 rounded-full bg-[#E6E4D9] dark:bg-[#283222] shimmer" />
              </div>
              <div className="h-4 w-3/4 bg-[#DFDCD0] dark:bg-[#323D2B] rounded shimmer" />
              <div className="h-3 w-1/2 bg-[#EBE9DF] dark:bg-[#242D1F] rounded shimmer" />
            </div>
          ))}
        </div>
      </div>

      {/* 4. Bottom Split Row: Assessments & Teachers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {[1, 2].map((card) => (
          <div key={card} className={cn(glassCard, "p-6 space-y-4")}>
            <div className="flex items-center justify-between">
              <div className="h-5 w-36 bg-[#E0DDCF] dark:bg-[#333E2B] rounded-lg shimmer-medium" />
              <div className="h-4 w-16 bg-[#E8E6DC] dark:bg-[#2A3324] rounded shimmer" />
            </div>
            <div className="space-y-3 pt-1">
              {[1, 2].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 p-3 rounded-xl bg-[#FAF9F2]/50 dark:bg-[#1D251A]/50 border border-[#ECEAE0]/60 dark:border-[#2A3425]/60"
                >
                  <div className="h-9 w-9 rounded-lg bg-[#E2E0D4] dark:bg-[#2E3827] shrink-0 shimmer" />
                  <div className="flex-1 space-y-1.5">
                    <div className="h-3.5 w-3/5 bg-[#DFDCD0] dark:bg-[#323D2B] rounded shimmer" />
                    <div className="h-2.5 w-2/5 bg-[#EBE9DF] dark:bg-[#252E20] rounded shimmer" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <span className="sr-only">Loading program progression details...</span>
    </div>
  );
}
