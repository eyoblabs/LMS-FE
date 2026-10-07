"use client";

import React from "react";
import { cn } from "@/lib/utils";

const glassCard =
  "bg-white/70 dark:bg-[#182015]/70 backdrop-blur-sm border border-[#E8E6DC]/70 dark:border-[#2A3624]/60 rounded-2xl shadow-2xs";

export function CertificatesSkeleton() {
  return (
    <div className="space-y-6 pb-12 animate-pulse" role="status" aria-label="Loading certificates">
      {/* Header Shimmer */}
      <div className="space-y-1">
        <div className="h-8 w-56 sm:w-72 bg-[#DDD9CC] dark:bg-[#323D2C] rounded-lg shimmer-medium" />
        <div className="h-3.5 w-72 sm:w-96 bg-[#E8E5DA] dark:bg-[#252E20] rounded shimmer" />
      </div>

      {/* 2-column Grid of Certificate Cards Shimmer */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[1, 2].map((i) => (
          <div key={i} className={cn(glassCard, "p-5 sm:p-6 space-y-4 flex flex-col justify-between")}>
            <div className="space-y-2">
              <div className="h-4 w-32 rounded bg-[#E8E5DA] dark:bg-[#2A3425] shimmer" />
              <div className="h-6 w-3/4 rounded-lg bg-[#DDD9CC] dark:bg-[#333E2B] shimmer-medium" />
              <div className="h-3 w-36 rounded bg-[#EBE8DC] dark:bg-[#242E1F] rounded shimmer" />
            </div>

            <div className="flex items-center gap-2 pt-3 border-t border-[#F0EEDF]/70 dark:border-[#283222]/70">
              <div className="h-8 w-28 rounded-xl bg-[#DDD9CC] dark:bg-[#323D2C] shimmer-medium" />
              <div className="h-8 w-24 rounded-xl bg-[#E8E5DA] dark:bg-[#2A3425] shimmer" />
            </div>
          </div>
        ))}
      </div>
      <span className="sr-only">Loading certificates...</span>
    </div>
  );
}
