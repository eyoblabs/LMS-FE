"use client";

import React from "react";

export function ProgramSkeleton() {
  return (
    <div className="space-y-5" role="status" aria-label="Loading academic programs">
      {/* KPI Stats Skeleton */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="p-4 rounded-2xl bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs space-y-2"
          >
            <div className="w-24 h-3 rounded shimmer" />
            <div className="w-16 h-6 rounded shimmer-medium" />
            <div className="w-32 h-2.5 rounded shimmer" />
          </div>
        ))}
      </div>

      {/* Toolbar Skeleton */}
      <div className="h-14 rounded-2xl bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826] shimmer" />

      {/* Cards Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="p-5 rounded-2xl bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs space-y-4"
          >
            <div className="flex justify-between items-start">
              <div className="space-y-1.5 flex-1">
                <div className="w-20 h-4 rounded-full shimmer" />
                <div className="w-48 h-5 rounded shimmer-medium" />
                <div className="w-36 h-3 rounded shimmer" />
              </div>
              <div className="w-16 h-6 rounded-full shimmer" />
            </div>
            <div className="grid grid-cols-3 gap-2 py-3 border-y border-[#F0EFEA] dark:border-[#2A3424]">
              <div className="h-8 rounded shimmer" />
              <div className="h-8 rounded shimmer" />
              <div className="h-8 rounded shimmer" />
            </div>
            <div className="flex justify-between items-center pt-1">
              <div className="w-28 h-3 rounded shimmer" />
              <div className="w-20 h-7 rounded-lg shimmer" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
