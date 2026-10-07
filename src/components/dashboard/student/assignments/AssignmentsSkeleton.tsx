"use client";

import React from "react";
import { cn } from "@/lib/utils";

const glassCard =
  "bg-white/70 dark:bg-[#182015]/70 backdrop-blur-sm border border-[#E8E6DC]/70 dark:border-[#2A3624]/60 rounded-2xl shadow-2xs";

export function AssignmentsSkeleton() {
  return (
    <div className="space-y-6 pb-12 animate-pulse" role="status" aria-label="Loading assignments">
      {/* Header Shimmer */}
      <div className="space-y-1 mb-6">
        <div className="h-3 w-20 bg-[#E8E5DA] dark:bg-[#2A3425] rounded shimmer" />
        <div className="h-8 w-48 sm:w-60 bg-[#DDD9CC] dark:bg-[#323D2C] rounded-xl shimmer-medium" />
        <div className="h-3.5 w-64 sm:w-96 bg-[#E8E5DA] dark:bg-[#252E20] rounded shimmer" />
      </div>

      {/* List Card Shimmer */}
      <div className={cn(glassCard, "divide-y divide-[#E8E6DC]/60 dark:divide-[#2D3528]/60 overflow-hidden")}>
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex items-center justify-between p-4 sm:p-5">
            <div className="flex items-center gap-4 min-w-0 flex-1">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-md bg-[#E8E5DA] dark:bg-[#283222] shrink-0 shimmer" />
              <div className="space-y-2 flex-1">
                <div
                  className="h-4 rounded bg-[#DDD9CC] dark:bg-[#333E2B] shimmer-medium"
                  style={{ width: `${60 + (i % 3) * 15}%` }}
                />
                <div className="h-3 w-40 rounded bg-[#EAE7DC] dark:bg-[#242E1F] shimmer" />
              </div>
            </div>
            <div className="w-4 h-4 rounded bg-[#E8E5DA] dark:bg-[#283222] shrink-0 shimmer ml-4" />
          </div>
        ))}
      </div>
      <span className="sr-only">Loading assignments list...</span>
    </div>
  );
}
