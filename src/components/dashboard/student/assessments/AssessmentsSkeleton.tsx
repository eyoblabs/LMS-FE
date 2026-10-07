"use client";

import React from "react";
import { cn } from "@/lib/utils";

const glassCard =
  "bg-white/70 dark:bg-[#182015]/70 backdrop-blur-sm border border-[#E8E6DC]/70 dark:border-[#2A3624]/60 rounded-xl shadow-2xs";

export function AssessmentsSkeleton() {
  return (
    <div className="pb-12 animate-pulse" role="status" aria-label="Loading assessments">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {[1, 2].map((i) => (
          <div key={i} className={cn(glassCard, "p-5 sm:p-7 space-y-5")}>
            {/* Module Badge */}
            <div className="h-5 w-32 rounded-full bg-[#E8E5DA] dark:bg-[#2A3425] shimmer" />

            {/* Title & Subtitle */}
            <div className="space-y-2">
              <div className="h-6 w-3/4 rounded-lg bg-[#DDD9CC] dark:bg-[#323D2C] shimmer-medium" />
              <div className="h-3.5 w-5/6 rounded bg-[#EBE8DC] dark:bg-[#242E1F] shimmer" />
            </div>

            {/* Stat Bar Placeholder */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 rounded-xl bg-[#FAF9F4]/70 dark:bg-[#1D251A]/70 border border-[#EBE8DC]/70 dark:border-[#2C3826]/70">
              {[1, 2, 3, 4].map((stat) => (
                <div key={stat} className="space-y-1.5">
                  <div className="h-2.5 w-12 bg-[#E8E5DA] dark:bg-[#2A3425] rounded shimmer" />
                  <div className="h-4 w-10 bg-[#DDD9CC] dark:bg-[#323D2C] rounded shimmer-medium" />
                </div>
              ))}
            </div>

            {/* Auto Save Note Box */}
            <div className="h-9 w-full rounded-lg bg-[#F4F3EB]/80 dark:bg-[#1E251A]/80 shimmer" />

            {/* Button */}
            <div className="h-10 w-44 rounded-lg bg-[#DDD9CC] dark:bg-[#323D2C] shimmer-medium" />
          </div>
        ))}
      </div>
      <span className="sr-only">Loading assessments and quizzes...</span>
    </div>
  );
}
