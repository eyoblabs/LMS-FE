"use client";

import React from "react";
import { cn } from "@/lib/utils";

const glassCard =
  "bg-white/70 dark:bg-[#182015]/70 backdrop-blur-sm border border-[#E8E6DC]/70 dark:border-[#2A3624]/60 rounded-xl shadow-2xs";

export function ProgressSkeleton() {
  return (
    <div className="space-y-6 pb-16 animate-pulse" role="status" aria-label="Loading academic progress">
      {/* Header Shimmer */}
      <div className="space-y-1">
        <div className="h-7 w-48 bg-[#DDD9CC] dark:bg-[#323D2C] rounded-lg shimmer-medium" />
        <div className="h-3.5 w-72 sm:w-96 bg-[#E8E5DA] dark:bg-[#252E20] rounded shimmer" />
      </div>

      {/* Progress Cards Shimmer */}
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className={cn(glassCard, "p-5 sm:p-6 space-y-4")}>
            <div className="flex items-center justify-between">
              <div className="space-y-1.5 flex-1">
                <div
                  className="h-4 rounded bg-[#DDD9CC] dark:bg-[#333E2B] shimmer-medium"
                  style={{ width: `${50 + (i % 3) * 15}%` }}
                />
                <div className="h-3 w-36 rounded bg-[#EBE8DC] dark:bg-[#242E1F] rounded shimmer" />
              </div>
              <div className="h-6 w-16 rounded-full bg-[#E8E5DA] dark:bg-[#2A3425] shimmer" />
            </div>

            {/* Progress Bar Placeholder */}
            <div className="w-full h-2 rounded-full bg-[#E8E5DA]/60 dark:bg-[#263121]/60 overflow-hidden">
              <div
                className="h-full bg-[#DDD9CC] dark:bg-[#384632] rounded-full shimmer"
                style={{ width: `${40 + i * 18}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-xs pt-1">
              <div className="h-3 w-28 bg-[#EBE8DC] dark:bg-[#242E1F] rounded shimmer" />
              <div className="h-3 w-16 bg-[#EBE8DC] dark:bg-[#242E1F] rounded shimmer" />
            </div>
          </div>
        ))}
      </div>
      <span className="sr-only">Loading course progress overview...</span>
    </div>
  );
}
