"use client";

import React from "react";

export function GemgamiSkeleton() {
  return (
    <div className="space-y-6 pb-12 font-manrope" aria-busy="true">
      {/* Header Skeleton */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EBE8DC] dark:border-[#2C3826] pb-5">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
          <div className="space-y-2">
            <div className="h-6 w-48 rounded bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
            <div className="h-3.5 w-64 rounded bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
          </div>
        </div>
        <div className="h-7 w-32 rounded-full bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
      </div>

      {/* Review Queue Metrics / Tabs Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="p-4 rounded-2xl border border-[#E8E6DC] dark:border-[#2A3624] bg-white dark:bg-[#1E261B] space-y-2"
          >
            <div className="h-4 w-24 rounded bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
            <div className="h-7 w-16 rounded bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
          </div>
        ))}
      </div>

      {/* Review Cards Skeleton */}
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="p-5 rounded-2xl border border-[#E8E6DC] dark:border-[#2A3624] bg-white dark:bg-[#1E261B] space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="h-5 w-1/3 rounded bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
              <div className="h-6 w-20 rounded-full bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
            </div>
            <div className="h-4 w-3/4 rounded bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
            <div className="flex gap-2 pt-1">
              <div className="h-8 w-24 rounded-lg bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
              <div className="h-8 w-24 rounded-lg bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
