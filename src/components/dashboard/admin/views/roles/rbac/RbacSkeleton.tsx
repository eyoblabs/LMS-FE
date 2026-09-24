"use client";

import React from "react";
import { ROLES } from "../rbacConstants";

export function RbacSkeleton() {
  return (
    <div className="space-y-5 font-manrope" role="status" aria-label="Loading RBAC matrix">
      {/* Top Header Skeleton */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-56 h-7 rounded-lg shimmer-strong" />
            <div className="w-24 h-5 rounded-full shimmer" />
          </div>
          <div className="w-80 h-3.5 rounded shimmer mt-1.5" />
        </div>
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl shimmer" />
          <div className="w-32 h-9 rounded-xl shimmer-medium" />
        </div>
      </div>

      {/* 4 System Role Cards Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="p-4 rounded-2xl bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs"
          >
            <div className="flex items-start justify-between">
              <div className="space-y-2 flex-1">
                <div className="w-24 h-3 rounded shimmer" />
                <div className="w-20 h-6 rounded shimmer-medium" />
                <div className="w-32 h-2.5 rounded shimmer" />
              </div>
              <div className="w-10 h-10 rounded-xl shimmer shrink-0" />
            </div>
          </div>
        ))}
      </div>

      {/* Filter / Search Toolbar Skeleton */}
      <div className="p-4 rounded-2xl bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs space-y-3">
        <div className="w-full h-10 rounded-xl shimmer" />
        <div className="flex flex-wrap gap-1.5 pt-1">
          {[1, 2, 3, 4, 5, 6, 7].map((i) => (
            <div key={i} className="w-16 h-7 rounded-lg shimmer" />
          ))}
        </div>
      </div>

      {/* Matrix Table Skeleton */}
      <div className="bg-white dark:bg-[#1A2217] rounded-2xl border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-manrope">
            <thead className="bg-[#FAF9F5] dark:bg-[#1E271B] border-b border-[#F0EFEA] dark:border-[#2A3424]">
              <tr>
                <th className="px-5 py-3 text-[10px] font-bold text-[#7B8573] dark:text-[#9DA694] tracking-wider uppercase min-w-[280px]">
                  CAPABILITY
                </th>
                {ROLES.map((role) => (
                  <th key={role.id} className="px-4 py-3 text-center min-w-[110px]">
                    <div className="flex flex-col items-center gap-1">
                      <div className="w-16 h-4 rounded shimmer-medium" />
                      <div className="w-12 h-2.5 rounded shimmer" />
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0EFEA] dark:divide-[#2A3424]">
              {Array.from({ length: 8 }).map((_, i) => (
                <tr key={i} className="border-b border-[#F0EFEA] dark:border-[#2A3424]">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="w-16 h-4 rounded shimmer" />
                      <div className={`h-4 rounded shimmer-medium ${i % 2 === 0 ? "w-44" : "w-36"}`} />
                    </div>
                    <div className={`h-2.5 rounded shimmer ${i % 3 === 0 ? "w-28" : "w-20"}`} />
                  </td>
                  {ROLES.map((r) => (
                    <td key={r.id} className="px-4 py-3.5 text-center">
                      <div className="inline-flex items-center justify-center w-7 h-7 rounded-lg shimmer mx-auto" />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
