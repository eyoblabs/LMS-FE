"use client";

import React from "react";

export function AdmissionsTableSkeleton() {
  return (
    <div className="bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] overflow-hidden shadow-sm">
      <div className="p-4 border-b border-[#E8E6DC] dark:border-[#2A2F22] flex items-center justify-between">
        <div className="h-4 w-32 bg-black/10 dark:bg-white/10 rounded shimmer" />
        <div className="h-4 w-20 bg-black/10 dark:bg-white/10 rounded shimmer" />
      </div>
      <div className="divide-y divide-[#E8E6DC]/60 dark:divide-[#2A2F22]/60">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div key={idx} className="p-4 flex items-center justify-between gap-4 shimmer-medium">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-black/10 dark:bg-white/10 rounded-full" />
              <div className="space-y-1.5">
                <div className="h-3.5 w-36 bg-black/10 dark:bg-white/10 rounded" />
                <div className="h-3 w-48 bg-black/10 dark:bg-white/10 rounded" />
              </div>
            </div>
            <div className="hidden sm:block h-3.5 w-32 bg-black/10 dark:bg-white/10 rounded" />
            <div className="h-5 w-20 bg-black/10 dark:bg-white/10 rounded-full" />
            <div className="h-8 w-16 bg-black/10 dark:bg-white/10 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}
