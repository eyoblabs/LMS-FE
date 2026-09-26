"use client";

import React from "react";

interface AdmissionsSubViewSkeletonProps {
  cols?: number;
}

export function AdmissionsSubViewSkeleton({ cols = 6 }: AdmissionsSubViewSkeletonProps) {
  return (
    <div className="space-y-4" role="status" aria-label="Loading admissions data">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3 bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] shadow-sm">
        <div className="w-72 h-8 rounded-lg shimmer" />
        <div className="w-36 h-4 rounded shimmer" />
      </div>

      <div className="bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] overflow-hidden shadow-sm">
        <div className="p-3.5 border-b border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0]/80 dark:bg-[#171D12]/80 flex gap-6">
          <div className="w-32 h-3.5 rounded shimmer" />
          <div className="w-24 h-3.5 rounded shimmer" />
          <div className="w-24 h-3.5 rounded shimmer" />
          <div className="w-20 h-3.5 rounded shimmer" />
          <div className="w-16 h-3.5 rounded shimmer ml-auto" />
        </div>
        <div className="divide-y divide-[#E8E6DC]/60 dark:divide-[#2A2F22]/60">
          {Array.from({ length: 5 }).map((_, idx) => (
            <div key={idx} className="p-3.5 flex items-center justify-between gap-4">
              <div className="space-y-1.5 min-w-[140px]">
                <div className={`h-3.5 rounded shimmer-medium ${idx % 2 === 0 ? "w-36" : "w-28"}`} />
                <div className="h-2.5 w-44 rounded shimmer" />
              </div>
              <div className="hidden sm:block h-3.5 w-32 rounded shimmer" />
              <div className="hidden md:block h-3.5 w-24 rounded shimmer" />
              <div className="h-4 w-12 rounded shimmer-strong" />
              <div className="h-6 w-20 rounded-full shimmer" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
