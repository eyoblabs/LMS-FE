"use client";

import React from "react";
import { cn } from "@/lib/utils";

const glassCard =
  "bg-white/70 dark:bg-[#182015]/70 backdrop-blur-sm border border-[#E8E6DC]/70 dark:border-[#2A3624]/60 rounded-xl shadow-2xs";

export function AssignmentDetailSkeleton() {
  return (
    <div className="space-y-6 pb-12 animate-pulse" role="status" aria-label="Loading assignment details">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Column: Instructions & Submission */}
        <div className={cn(glassCard, "lg:col-span-8 p-5 sm:p-7 space-y-6")}>
          {/* Header */}
          <div className="border-b border-[#EFECE2] dark:border-[#283322] pb-5 space-y-2">
            <div className="h-3 w-32 bg-[#E8E5DA] dark:bg-[#2A3425] rounded shimmer" />
            <div className="h-7 w-3/4 bg-[#DDD9CC] dark:bg-[#323D2C] rounded-lg shimmer-medium" />
            <div className="flex items-center gap-4 pt-1">
              <div className="h-3 w-28 bg-[#E8E5DA] dark:bg-[#252E20] rounded shimmer" />
              <div className="h-3 w-20 bg-[#E8E5DA] dark:bg-[#252E20] rounded shimmer" />
            </div>
          </div>

          {/* Instructions Box */}
          <div className="space-y-2.5">
            <div className="h-4 w-28 bg-[#DDD9CC] dark:bg-[#333E2B] rounded shimmer" />
            <div className="h-3 w-full bg-[#EBE8DC] dark:bg-[#242E1F] rounded shimmer" />
            <div className="h-3 w-5/6 bg-[#EBE8DC] dark:bg-[#242E1F] rounded shimmer" />
            <div className="h-3 w-2/3 bg-[#EBE8DC] dark:bg-[#242E1F] rounded shimmer" />
          </div>

          {/* Attachment Placeholder */}
          <div className="h-12 w-full rounded-xl bg-[#FAF9F4] dark:bg-[#1D251A] border border-[#ECE9DF] dark:border-[#2B3526] shimmer" />

          {/* Dropzone Placeholder */}
          <div className="h-32 w-full rounded-xl border-2 border-dashed border-[#DDD9CC] dark:border-[#323E2C] bg-[#FAF9F5]/50 dark:bg-[#1B2317]/50 shimmer" />

          {/* Submit Actions */}
          <div className="flex items-center gap-3 pt-2">
            <div className="h-10 w-28 rounded-xl bg-[#E8E5DA] dark:bg-[#2A3425] shimmer" />
            <div className="h-10 w-36 rounded-xl bg-[#DDD9CC] dark:bg-[#323E2C] shimmer-medium" />
          </div>
        </div>

        {/* Right Column: Rubric Card */}
        <div className={cn(glassCard, "lg:col-span-4 p-5 space-y-4")}>
          <div className="h-5 w-32 bg-[#DDD9CC] dark:bg-[#323D2C] rounded shimmer-medium" />
          <div className="space-y-3 pt-1">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="p-3 rounded-xl bg-[#FAF9F4]/70 dark:bg-[#1D251A]/70 border border-[#ECE9DF]/70 dark:border-[#2A3525]/70 space-y-1.5"
              >
                <div className="flex justify-between">
                  <div className="h-3.5 w-3/4 bg-[#DDD9CC] dark:bg-[#323D2B] rounded shimmer" />
                  <div className="h-3.5 w-8 bg-[#E8E5DA] dark:bg-[#252E20] rounded shimmer" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <span className="sr-only">Loading assignment instructions and rubric...</span>
    </div>
  );
}
