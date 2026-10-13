"use client";

import React from "react";

export function WorkflowKanbanSkeleton() {
  return (
    <div
      className="flex gap-4 overflow-x-auto pb-6 scrollbar-thin"
      aria-busy="true"
      aria-label="Loading approval workflow"
    >
      {[1, 2, 3, 4, 5, 6, 7].map((colIndex) => (
        <div
          key={colIndex}
          className="w-[300px] min-w-[280px] shrink-0 rounded-2xl bg-[#FAF9F5] dark:bg-[#161E14] border border-[#E8E6DC] dark:border-[#2A2F22] p-3 space-y-3"
        >
          {/* Column Header Skeleton */}
          <div className="flex items-center justify-between pb-2 border-b border-[#E8E6DC] dark:border-[#2A2F22]">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full shimmer" />
              <div className="h-4 w-24 rounded shimmer-medium" />
            </div>
            <div className="h-4 w-6 rounded-full shimmer" />
          </div>

          {/* Cards Skeletons */}
          <div className="space-y-3">
            {[1, 2].map((cardIndex) => (
              <div
                key={cardIndex}
                className="p-4 rounded-xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="h-4 w-16 rounded-md shimmer-medium" />
                  <div className="w-2 h-2 rounded-full shimmer" />
                </div>
                <div className="space-y-1.5">
                  <div className="h-4 w-4/5 rounded shimmer-strong" />
                  <div className="h-3.5 w-2/3 rounded shimmer" />
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-[#F2EFE8] dark:border-[#252E20]">
                  <div className="h-3 w-20 rounded shimmer" />
                  <div className="w-5 h-5 rounded-full shimmer-medium" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
