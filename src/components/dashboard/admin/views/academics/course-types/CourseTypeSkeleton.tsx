"use client";

import React from "react";

export function CourseTypeSkeleton() {
  return (
    <div className="space-y-6 font-manrope animate-in fade-in duration-300">
      {/* Header Skeleton */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="h-7 w-48 rounded-xl shimmer-strong" />
          <div className="h-4 w-72 rounded-lg shimmer" />
        </div>
        <div className="flex gap-2">
          <div className="h-9 w-24 rounded-xl shimmer-medium" />
          <div className="h-9 w-28 rounded-xl shimmer-medium" />
        </div>
      </div>

      {/* Stats Cards Skeleton */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="p-4 rounded-2xl bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs relative overflow-hidden"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="h-3 w-24 rounded-md shimmer" />
              <div className="w-8 h-8 rounded-xl shimmer-medium" />
            </div>
            <div className="h-7 w-16 rounded-lg shimmer-strong mb-1.5" />
            <div className="h-3 w-28 rounded-md shimmer" />
          </div>
        ))}
      </div>

      {/* Toolbar Skeleton */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3 rounded-2xl bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826]">
        <div className="h-9 w-full sm:w-72 rounded-xl shimmer-medium" />
        <div className="flex gap-2 w-full sm:w-auto justify-end">
          <div className="h-9 w-44 rounded-xl shimmer-medium" />
          <div className="h-9 w-32 rounded-xl shimmer-medium" />
        </div>
      </div>

      {/* Cards Shimmer Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="p-5 rounded-2xl bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs relative overflow-hidden space-y-4"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl shimmer-medium" />
                <div className="space-y-1.5">
                  <div className="h-4 w-32 rounded-md shimmer-strong" />
                  <div className="h-3 w-20 rounded-md shimmer" />
                </div>
              </div>
              <div className="h-5 w-14 rounded-full shimmer-medium" />
            </div>
            <div className="h-8 w-full rounded-lg shimmer" />
            <div className="pt-3 border-t border-[#F0EFEA] dark:border-[#2C3826] flex items-center justify-between">
              <div className="h-4 w-24 rounded-md shimmer" />
              <div className="h-4 w-16 rounded-md shimmer" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
