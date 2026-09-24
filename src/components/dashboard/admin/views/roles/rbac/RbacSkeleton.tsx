"use client";

import React from "react";

export function RbacSkeleton() {
  return (
    <div className="space-y-5" role="status" aria-label="Loading RBAC matrix">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <div className="w-48 h-6 rounded-lg shimmer" />
          <div className="w-72 h-3.5 rounded shimmer" />
        </div>
        <div className="flex gap-2">
          <div className="w-9 h-9 rounded-xl shimmer" />
          <div className="w-28 h-9 rounded-xl shimmer" />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="p-4 rounded-2xl bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs space-y-2">
            <div className="w-20 h-3 rounded shimmer" />
            <div className="w-14 h-5 rounded shimmer-medium" />
            <div className="w-32 h-2.5 rounded shimmer" />
          </div>
        ))}
      </div>
      <div className="bg-white dark:bg-[#1A2217] rounded-2xl border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs overflow-hidden">
        <div className="p-4 space-y-3">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="w-40 h-4 rounded shimmer" />
              <div className="flex-1 flex gap-6 justify-end">
                {[1, 2, 3, 4].map((j) => (
                  <div key={j} className="w-6 h-6 rounded-md shimmer-medium" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
