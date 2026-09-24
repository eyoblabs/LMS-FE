"use client";

import React from "react";

interface AdminStudentTableSkeletonProps {
  rows?: number;
}

export function AdminStudentTableSkeleton({ rows = 6 }: AdminStudentTableSkeletonProps) {
  const rowPlaceholders = [
    { nameW: "w-32", emailW: "w-44", phoneW: "w-28", statusW: "w-16", dateW: "w-24" },
    { nameW: "w-40", emailW: "w-48", phoneW: "w-24", statusW: "w-20", dateW: "w-20" },
    { nameW: "w-28", emailW: "w-36", phoneW: "w-32", statusW: "w-16", dateW: "w-24" },
    { nameW: "w-36", emailW: "w-40", phoneW: "w-28", statusW: "w-16", dateW: "w-20" },
    { nameW: "w-44", emailW: "w-52", phoneW: "w-24", statusW: "w-20", dateW: "w-24" },
    { nameW: "w-32", emailW: "w-36", phoneW: "w-28", statusW: "w-16", dateW: "w-20" },
  ];

  const displayRows = Array.from({ length: rows }, (_, i) => rowPlaceholders[i % rowPlaceholders.length]);

  return (
    <>
      {displayRows.map((p, idx) => (
        <tr
          key={idx}
          className="border-b border-[#F0EFEA] dark:border-[#2A3424] transition-colors"
        >
          {/* Student Name & Email */}
          <td className="px-5 py-3.5">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full shimmer-medium shrink-0" />
              <div className="space-y-1.5 flex-1 min-w-0">
                <div className={`h-3.5 ${p.nameW} rounded-md shimmer-strong`} />
                <div className={`h-2.5 ${p.emailW} rounded shimmer`} />
              </div>
            </div>
          </td>

          {/* Contact / Phone */}
          <td className="px-5 py-3.5">
            <div className={`h-3 ${p.phoneW} rounded shimmer`} />
          </td>

          {/* Status */}
          <td className="px-5 py-3.5">
            <div className={`h-5 ${p.statusW} rounded-full shimmer`} />
          </td>

          {/* Joined Date */}
          <td className="px-5 py-3.5">
            <div className={`h-3 ${p.dateW} rounded shimmer`} />
          </td>

          {/* Actions */}
          <td className="px-5 py-3.5 text-right">
            <div className="h-7 w-16 rounded-lg shimmer-medium ml-auto" />
          </td>
        </tr>
      ))}
    </>
  );
}
