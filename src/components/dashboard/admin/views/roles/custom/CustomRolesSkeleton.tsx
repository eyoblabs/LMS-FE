"use client";

import React from "react";

export function CustomRolesSkeleton() {
  return (
    <div className="space-y-5 font-manrope" role="status" aria-label="Loading custom roles">
      {/* Header Skeleton */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-44 h-7 rounded-lg shimmer-strong" />
            <div className="w-20 h-5 rounded-full shimmer" />
          </div>
          <div className="w-80 h-3.5 rounded shimmer mt-1.5" />
        </div>
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl shimmer" />
          <div className="w-36 h-9 rounded-xl shimmer-medium" />
        </div>
      </div>

      {/* Grid of Custom Role Cards Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="p-5 rounded-2xl bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs space-y-4"
          >
            {/* Top row */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl shimmer-medium shrink-0" />
                <div className="space-y-1.5">
                  <div className={`h-4 rounded shimmer-strong ${i % 2 === 0 ? "w-36" : "w-28"}`} />
                  <div className={`h-3 rounded shimmer ${i % 2 === 0 ? "w-52" : "w-40"}`} />
                </div>
              </div>
              <div className="w-16 h-5 rounded-full shimmer shrink-0" />
            </div>

            {/* Permissions Preview Chips */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {[1, 2, 3, 4].map((j) => (
                <div
                  key={j}
                  className={`h-5 rounded shimmer ${
                    j === 1 ? "w-24" : j === 2 ? "w-28" : j === 3 ? "w-20" : "w-16"
                  }`}
                />
              ))}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-3 border-t border-[#F0EFEA] dark:border-[#2A3424]">
              <div className="w-20 h-4 rounded shimmer" />
              <div className="flex items-center gap-2">
                <div className="w-16 h-7 rounded-lg shimmer-medium" />
                <div className="w-16 h-7 rounded-lg shimmer" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
