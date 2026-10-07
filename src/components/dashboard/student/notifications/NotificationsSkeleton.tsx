"use client";

import React from "react";

export function NotificationsSkeleton() {
  return (
    <div className="space-y-6 pb-12" aria-busy="true">
      {/* Header Skeleton */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="h-7 w-40 rounded-lg bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
          <div className="h-4 w-72 rounded bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
        </div>
        <div className="h-9 w-32 rounded-xl bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
      </div>

      {/* Filter Tabs Skeleton */}
      <div className="flex items-center gap-2 border-b border-[#E8E6DC] dark:border-[#2A3624] pb-3">
        <div className="h-7 w-16 rounded-full bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
        <div className="h-7 w-20 rounded-full bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
      </div>

      {/* Notifications List Skeleton */}
      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, idx) => (
          <div
            key={idx}
            className="p-4 sm:p-5 rounded-2xl border border-[#E8E6DC]/70 dark:border-[#2A3624]/60 bg-white/60 dark:bg-[#182015]/60 flex items-start gap-4"
          >
            <div className="w-9 h-9 rounded-xl bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse shrink-0 mt-0.5" />
            <div className="flex-1 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="h-4 w-1/3 rounded bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
                <div className="h-3 w-16 rounded bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
              </div>
              <div className="h-3.5 w-3/4 rounded bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
              <div className="h-2.5 w-20 rounded bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse mt-2" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
