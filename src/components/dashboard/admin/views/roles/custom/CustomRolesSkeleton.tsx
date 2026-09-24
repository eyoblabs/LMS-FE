"use client";

import React from "react";

export function CustomRolesSkeleton() {
  return (
    <div className="space-y-5" role="status" aria-label="Loading custom roles">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <div className="w-44 h-6 rounded-lg shimmer" />
          <div className="w-64 h-3.5 rounded shimmer" />
        </div>
        <div className="w-32 h-9 rounded-xl shimmer-medium" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="p-5 rounded-2xl bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <div className="w-32 h-4 rounded shimmer-medium" />
              <div className="w-16 h-5 rounded-full shimmer" />
            </div>
            <div className="w-full h-3 rounded shimmer" />
            <div className="flex gap-1.5">
              {[1, 2, 3].map((j) => (
                <div key={j} className="w-14 h-5 rounded shimmer" />
              ))}
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-[#F0EFEA] dark:border-[#2A3424]">
              <div className="w-20 h-3 rounded shimmer" />
              <div className="flex gap-2">
                <div className="w-16 h-7 rounded-lg shimmer" />
                <div className="w-16 h-7 rounded-lg shimmer" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
