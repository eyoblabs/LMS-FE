"use client";

import React from "react";

export function DiscussionsSkeleton() {
  return (
    <div className="space-y-6 pb-12" aria-busy="true">
      {/* Header Skeleton */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="h-7 w-36 rounded-lg bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
          <div className="h-4 w-64 rounded bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
        </div>
        <div className="h-9 w-32 rounded-xl bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
      </div>

      {/* Filters Bar Skeleton */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="h-9 w-48 rounded-xl bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
        <div className="h-9 w-full sm:w-64 rounded-xl bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
      </div>

      {/* Threads List Skeleton */}
      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, idx) => (
          <div
            key={idx}
            className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#182015] border border-[#E8E6DC]/70 dark:border-[#2A3624]/60 shadow-2xs flex items-center justify-between gap-4"
          >
            <div className="space-y-2 flex-1">
              <div className="h-4 w-2/5 rounded bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
              <div className="h-3 w-1/4 rounded bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
            </div>
            <div className="h-6 w-12 rounded-full bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
