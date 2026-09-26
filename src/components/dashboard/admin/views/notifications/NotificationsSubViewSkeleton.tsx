"use client";

import React from "react";

export function NotificationsSubViewSkeleton() {
  return (
    <div className="space-y-4" role="status" aria-label="Loading notification broadcasts">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3 bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] shadow-sm">
        <div className="w-72 h-8 rounded-lg shimmer" />
        <div className="w-36 h-4 rounded shimmer" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="p-5 rounded-2xl bg-white dark:bg-[#1E2419] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-sm space-y-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl shimmer-medium shrink-0" />
                <div className="space-y-1.5">
                  <div className={`h-4 rounded shimmer-strong ${idx % 2 === 0 ? "w-28" : "w-20"}`} />
                  <div className="w-16 h-2.5 rounded shimmer" />
                </div>
              </div>
              <div className="w-14 h-5 rounded-full shimmer" />
            </div>
            <div className="space-y-2">
              <div className="w-full h-3 rounded shimmer" />
              <div className="w-3/4 h-3 rounded shimmer" />
            </div>
            <div className="pt-2 border-t border-[#E8E6DC]/60 dark:border-[#2A2F22]/60 flex items-center justify-between">
              <div className="w-20 h-3 rounded shimmer" />
              <div className="w-16 h-3 rounded shimmer" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
