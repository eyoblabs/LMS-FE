"use client";

import React from "react";

interface CourseGridSkeletonProps {
  cards?: number;
}

export function CourseGridSkeleton({ cards = 6 }: CourseGridSkeletonProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: cards }).map((_, idx) => (
        <div
          key={idx}
          className="bg-white dark:bg-[#1A2217] rounded-2xl border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs overflow-hidden flex flex-col justify-between"
        >
          {/* Cover */}
          <div className="w-full h-36 shimmer-medium" />

          {/* Content */}
          <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex justify-between">
                <div className="w-20 h-4 rounded-md shimmer" />
                <div className="w-16 h-3 rounded shimmer" />
              </div>
              <div className="w-48 h-4 rounded shimmer-strong" />
              <div className="w-32 h-3 rounded shimmer" />
              <div className="w-full h-6 rounded shimmer mt-1" />
            </div>

            <div className="pt-2 border-t border-[#EBE8DC]/60 dark:border-[#2C3826]/60 space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full shimmer shrink-0" />
                <div className="w-28 h-3 rounded shimmer" />
              </div>
              <div className="flex justify-between">
                <div className="w-20 h-3 rounded shimmer" />
                <div className="w-20 h-3 rounded shimmer" />
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-4 py-2.5 bg-[#F8F7F0]/60 dark:bg-[#141B12]/60 border-t border-[#EBE8DC] dark:border-[#2C3826] flex justify-between">
            <div className="w-16 h-4 rounded shimmer" />
            <div className="w-6 h-4 rounded shimmer" />
          </div>
        </div>
      ))}
    </div>
  );
}
