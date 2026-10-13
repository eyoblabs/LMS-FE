"use client";

import React from "react";

export function ReviewWorkspaceSkeleton() {
  return (
    <div className="space-y-6 pb-12 font-manrope" aria-busy="true">
      {/* Top Banner Skeleton */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl shimmer-medium" />
            <div className="space-y-1.5">
              <div className="h-6 w-56 rounded shimmer-strong" />
              <div className="h-3.5 w-40 rounded shimmer" />
            </div>
          </div>
          <div className="flex gap-2">
            <div className="h-9 w-28 rounded-xl shimmer-medium" />
            <div className="h-9 w-40 rounded-xl shimmer-strong" />
          </div>
        </div>
      </div>

      {/* Main 2-Column Grid Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left 2 Cols: Content Tabs & Inspector */}
        <div className="lg:col-span-2 space-y-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] space-y-4">
            <div className="flex gap-2 border-b border-[#F2EFE8] dark:border-[#252E20] pb-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-8 w-24 rounded-lg shimmer" />
              ))}
            </div>
            <div className="space-y-3 pt-2">
              <div className="h-4 w-3/4 rounded shimmer-medium" />
              <div className="h-4 w-full rounded shimmer" />
              <div className="h-4 w-5/6 rounded shimmer" />
              <div className="h-28 w-full rounded-xl shimmer" />
            </div>
          </div>
        </div>

        {/* Right Col: Doctrinal Checklist */}
        <div className="lg:col-span-1 space-y-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] space-y-4">
            <div className="h-4 w-44 rounded shimmer-strong" />
            <div className="h-3 w-full rounded shimmer" />
            <div className="space-y-3 pt-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="p-3 rounded-xl border border-[#F2EFE8] dark:border-[#252E20] space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded shimmer-medium shrink-0" />
                    <div className="h-3.5 w-full rounded shimmer" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
