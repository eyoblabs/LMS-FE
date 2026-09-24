"use client";

import React from "react";

interface ProgramTableSkeletonProps {
  rows?: number;
}

export function ProgramTableSkeleton({ rows = 6 }: ProgramTableSkeletonProps) {
  const rowPlaceholders = [
    { nameW: "w-44", amharicW: "w-32", codeW: "w-14", deptW: "w-24" },
    { nameW: "w-52", amharicW: "w-36", codeW: "w-16", deptW: "w-28" },
    { nameW: "w-36", amharicW: "w-28", codeW: "w-12", deptW: "w-20" },
    { nameW: "w-48", amharicW: "w-32", codeW: "w-16", deptW: "w-24" },
    { nameW: "w-40", amharicW: "w-24", codeW: "w-14", deptW: "w-20" },
    { nameW: "w-44", amharicW: "w-30", codeW: "w-16", deptW: "w-24" },
  ];

  const displayRows = Array.from({ length: rows }, (_, i) => rowPlaceholders[i % rowPlaceholders.length]);

  return (
    <>
      {displayRows.map((p, idx) => (
        <tr
          key={idx}
          className="border-b border-[#F0EFEA] dark:border-[#2A3424] transition-colors"
        >
          {/* Program / Code */}
          <td className="px-5 py-3.5">
            <div className="flex items-center gap-2">
              <div className={`h-4 ${p.codeW} rounded shimmer shrink-0`} />
              <div className="space-y-1 min-w-0">
                <div className={`h-3.5 ${p.nameW} rounded shimmer-strong`} />
                <div className={`h-2.5 ${p.amharicW} rounded shimmer`} />
              </div>
            </div>
          </td>

          {/* Department */}
          <td className="px-4 py-3.5">
            <div className={`h-5 ${p.deptW} rounded-full shimmer`} />
          </td>

          {/* Duration */}
          <td className="px-4 py-3.5">
            <div className="space-y-1">
              <div className="w-16 h-3 rounded shimmer-medium" />
              <div className="w-20 h-2.5 rounded shimmer" />
            </div>
          </td>

          {/* Students */}
          <td className="px-4 py-3.5 text-center">
            <div className="w-10 h-4 rounded shimmer mx-auto" />
          </td>

          {/* Courses */}
          <td className="px-4 py-3.5 text-center">
            <div className="w-8 h-4 rounded shimmer mx-auto" />
          </td>

          {/* Status */}
          <td className="px-4 py-3.5 text-center">
            <div className="w-14 h-5 rounded-full shimmer-medium mx-auto" />
          </td>

          {/* Actions */}
          <td className="px-5 py-3.5 text-right">
            <div className="flex items-center justify-end gap-1">
              <div className="w-7 h-7 rounded-lg shimmer" />
              <div className="w-7 h-7 rounded-lg shimmer" />
              <div className="w-7 h-7 rounded-lg shimmer" />
            </div>
          </td>
        </tr>
      ))}
    </>
  );
}
