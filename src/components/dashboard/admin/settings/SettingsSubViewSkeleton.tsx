"use client";

import React from "react";

export function SettingsSubViewSkeleton() {
  return (
    <div className="flex-1 bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] p-6 space-y-4 animate-in fade-in duration-200">
      <div className="h-5 w-44 rounded shimmer-strong" />
      <div className="h-3 w-64 rounded shimmer mb-6" />

      <div className="space-y-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="space-y-1.5">
            <div className="h-3 w-28 rounded shimmer-medium" />
            <div className="h-9 w-full rounded-lg shimmer" />
          </div>
        ))}
      </div>

      <div className="h-10 w-32 rounded-lg shimmer-medium mt-6" />
    </div>
  );
}
