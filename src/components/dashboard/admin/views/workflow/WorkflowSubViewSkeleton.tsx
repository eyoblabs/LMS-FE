"use client";

import React from "react";

export function WorkflowSubViewSkeleton() {
  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="p-4 rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] bg-white dark:bg-[#1E2419] space-y-2"
          >
            <div className="h-3 w-20 rounded shimmer" />
            <div className="h-6 w-12 rounded shimmer-strong" />
          </div>
        ))}
      </div>

      <div className="p-4 rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] bg-white dark:bg-[#1E2419] space-y-3">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="p-4 rounded-lg border border-[#E8E6DC]/60 dark:border-[#2A2F22]/60 bg-[#F8F7F0]/40 dark:bg-[#141B12]/40 flex items-center justify-between"
          >
            <div className="space-y-2 flex-1">
              <div className="h-4 w-52 rounded shimmer-strong" />
              <div className="h-3 w-36 rounded shimmer" />
            </div>
            <div className="h-8 w-28 rounded-lg shimmer-medium" />
          </div>
        ))}
      </div>
    </div>
  );
}
