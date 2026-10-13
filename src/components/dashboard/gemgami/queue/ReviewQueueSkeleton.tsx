"use client";

import React from "react";

export function ReviewQueueSkeleton() {
  return (
    <div
      className="grid grid-cols-1 md:grid-cols-2 gap-4"
      aria-busy="true"
      aria-label="Loading review queue"
    >
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="p-5 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] space-y-4"
        >
          {/* Top row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-5 w-16 rounded-md shimmer-medium" />
              <div className="h-4 w-20 rounded-full shimmer" />
            </div>
            <div className="h-3 w-12 rounded shimmer" />
          </div>

          {/* Title */}
          <div className="space-y-2">
            <div className="h-5 w-4/5 rounded shimmer-strong" />
            <div className="h-4 w-2/3 rounded shimmer" />
          </div>

          {/* Submitter */}
          <div className="flex items-center gap-2.5 pt-2 border-t border-[#F2EFE8] dark:border-[#252E20]">
            <div className="w-6 h-6 rounded-full shimmer-medium shrink-0" />
            <div className="h-3.5 w-32 rounded shimmer" />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 pt-1">
            <div className="h-9 flex-1 rounded-xl shimmer-medium" />
            <div className="h-9 w-20 rounded-xl shimmer" />
          </div>
        </div>
      ))}
    </div>
  );
}
