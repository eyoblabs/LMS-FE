"use client";

import React from "react";

export function SettingsSkeleton() {
  return (
    <div className="space-y-6 pb-12 max-w-4xl" aria-busy="true">
      {/* Header Skeleton */}
      <div className="space-y-2">
        <div className="h-7 w-48 rounded-lg bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
        <div className="h-4 w-72 rounded bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
      </div>

      {/* Tabs Skeleton */}
      <div className="flex items-center gap-2 border-b border-[#E8E6DC] dark:border-[#2A3624] pb-3">
        <div className="h-7 w-28 rounded-full bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
        <div className="h-7 w-36 rounded-full bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
      </div>

      {/* Profile Form Card Skeleton */}
      <div className="rounded-2xl border border-[#E8E6DC] dark:border-[#2A3624] bg-white dark:bg-[#1E261B] p-6 space-y-6">
        {/* Avatar circle */}
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse shrink-0" />
          <div className="space-y-2">
            <div className="h-4 w-32 rounded bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
            <div className="h-3 w-48 rounded bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
          </div>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="space-y-1.5">
              <div className="h-3.5 w-20 rounded bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
              <div className="h-10 w-full rounded-xl bg-[#E9E7DB]/60 dark:bg-[#242B1F]/60 animate-pulse" />
            </div>
          ))}
        </div>

        {/* Button */}
        <div className="pt-2">
          <div className="h-10 w-32 rounded-xl bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
        </div>
      </div>
    </div>
  );
}
