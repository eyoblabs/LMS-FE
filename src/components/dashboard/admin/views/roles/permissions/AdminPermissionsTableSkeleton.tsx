"use client";

import React from "react";

interface AdminPermissionsTableSkeletonProps {
  rows?: number;
}

export function AdminPermissionsTableSkeleton({ rows = 6 }: AdminPermissionsTableSkeletonProps) {
  return (
    <>
      {Array.from({ length: rows }).map((_, i) => (
        <tr
          key={i}
          className="border-b border-[#F0EFEA] dark:border-[#2A3424] animate-pulse"
        >
          {/* Permission & Code */}
          <td className="px-5 py-3.5">
            <div className="space-y-1.5 max-w-xs">
              <div className="w-36 h-3.5 bg-[#E8E6DC] dark:bg-[#2A3424] rounded shimmer" />
              <div className="w-24 h-2.5 bg-[#E8E6DC] dark:bg-[#2A3424] rounded shimmer" />
            </div>
          </td>

          {/* Module */}
          <td className="px-5 py-3.5">
            <div className="w-20 h-5 bg-[#E8E6DC] dark:bg-[#2A3424] rounded-full shimmer" />
          </td>

          {/* Role Grants */}
          <td className="px-5 py-3.5">
            <div className="flex gap-1.5">
              <div className="w-14 h-4 bg-[#E8E6DC] dark:bg-[#2A3424] rounded shimmer" />
              <div className="w-14 h-4 bg-[#E8E6DC] dark:bg-[#2A3424] rounded shimmer" />
            </div>
          </td>

          {/* Risk Level */}
          <td className="px-5 py-3.5">
            <div className="w-16 h-5 bg-[#E8E6DC] dark:bg-[#2A3424] rounded-full shimmer" />
          </td>

          {/* Users with Access */}
          <td className="px-5 py-3.5">
            <div className="w-12 h-3.5 bg-[#E8E6DC] dark:bg-[#2A3424] rounded shimmer" />
          </td>

          {/* Actions */}
          <td className="px-5 py-3.5 text-right">
            <div className="w-20 h-7 bg-[#E8E6DC] dark:bg-[#2A3424] rounded-lg shimmer ml-auto" />
          </td>
        </tr>
      ))}
    </>
  );
}
