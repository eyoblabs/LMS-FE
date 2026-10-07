"use client";

import React from "react";

export function DigitalLibrarySkeleton() {
  return (
    <div className="space-y-6 pb-12 font-manrope" aria-busy="true">
      {/* Header Skeleton */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="h-7 w-48 rounded-lg bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
          <div className="h-4 w-72 rounded bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
        </div>
        <div className="h-9 w-64 rounded-xl bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
      </div>

      {/* Category Pills Skeleton */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="h-8 w-24 rounded-full bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse shrink-0"
          />
        ))}
      </div>

      {/* Manuscripts & Books Grid Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="rounded-2xl border border-[#E8E6DC] dark:border-[#2A3624] bg-white dark:bg-[#1C2218] p-5 space-y-4"
          >
            <div className="flex items-start gap-4">
              <div className="w-14 h-20 rounded-lg bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse shrink-0" />
              <div className="space-y-2 flex-1">
                <div className="h-3 w-16 rounded bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
                <div className="h-4 w-full rounded bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
                <div className="h-3 w-3/4 rounded bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
              </div>
            </div>
            <div className="pt-2 flex items-center justify-between border-t border-[#E8E6DC]/60 dark:border-[#2A3624]/60">
              <div className="h-3 w-16 rounded bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
              <div className="h-8 w-24 rounded-lg bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
