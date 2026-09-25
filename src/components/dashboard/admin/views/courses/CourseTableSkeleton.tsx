"use client";

import React from "react";

interface CourseTableSkeletonProps {
  rows?: number;
}

export function CourseTableSkeleton({ rows = 6 }: CourseTableSkeletonProps) {
  const rowConfigs = [
    { titleW: "w-48", amharicW: "w-32", instW: "w-28", catW: "w-20" },
    { titleW: "w-56", amharicW: "w-40", instW: "w-32", catW: "w-24" },
    { titleW: "w-40", amharicW: "w-28", instW: "w-24", catW: "w-20" },
    { titleW: "w-52", amharicW: "w-36", instW: "w-30", catW: "w-22" },
    { titleW: "w-44", amharicW: "w-24", instW: "w-28", catW: "w-20" },
    { titleW: "w-48", amharicW: "w-32", instW: "w-26", catW: "w-24" },
  ];

  const items = Array.from({ length: rows }, (_, i) => rowConfigs[i % rowConfigs.length]);

  return (
    <>
      {items.map((row, idx) => (
        <tr key={idx} className="border-b border-[#EBE8DC] dark:border-[#2C3826]">
          {/* Course & Program */}
          <td className="py-3 px-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl shimmer-medium shrink-0" />
              <div className="space-y-1.5 flex-1 min-w-0">
                <div className={`h-4 ${row.titleW} rounded-md shimmer-strong`} />
                <div className={`h-2.5 ${row.amharicW} rounded shimmer`} />
                <div className="w-24 h-2 rounded shimmer" />
              </div>
            </div>
          </td>

          {/* Category & Track */}
          <td className="py-3 px-4">
            <div className="space-y-1">
              <div className={`h-4 ${row.catW} rounded-md shimmer`} />
              <div className="w-16 h-2 rounded shimmer" />
            </div>
          </td>

          {/* Instructor */}
          <td className="py-3 px-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full shimmer shrink-0" />
              <div className="space-y-1">
                <div className={`h-3.5 ${row.instW} rounded shimmer-medium`} />
                <div className="w-24 h-2 rounded shimmer" />
              </div>
            </div>
          </td>

          {/* Status */}
          <td className="py-3 px-4">
            <div className="space-y-1">
              <div className="w-20 h-5 rounded-full shimmer-medium" />
              <div className="w-24 h-2 rounded shimmer" />
            </div>
          </td>

          {/* Metrics */}
          <td className="py-3 px-4">
            <div className="space-y-1">
              <div className="w-16 h-3.5 rounded shimmer" />
              <div className="w-14 h-2.5 rounded shimmer" />
            </div>
          </td>

          {/* Pricing */}
          <td className="py-3 px-4">
            <div className="w-14 h-4 rounded shimmer" />
          </td>

          {/* Actions */}
          <td className="py-3 px-4 text-right">
            <div className="flex items-center justify-end gap-1.5">
              <div className="w-7 h-7 rounded-lg shimmer" />
              <div className="w-7 h-7 rounded-lg shimmer" />
            </div>
          </td>
        </tr>
      ))}
    </>
  );
}
