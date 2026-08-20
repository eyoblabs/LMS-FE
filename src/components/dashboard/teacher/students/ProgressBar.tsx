"use client";

import React from "react";

interface ProgressBarProps {
  value: number;
  showLabel?: boolean;
  height?: string;
}

export function ProgressBar({
  value,
  showLabel = true,
  height = "h-2",
}: ProgressBarProps) {
  const barColor =
    value >= 80
      ? "bg-[#567440]"
      : value >= 50
      ? "bg-[#D9A441]"
      : "bg-[#C53B34]";

  return (
    <div className="flex items-center gap-2">
      <div className={`flex-1 bg-[#EBEAE4] ${height} rounded-full overflow-hidden`}>
        <div
          className={`h-full rounded-full transition-all duration-500 ${barColor}`}
          style={{ width: `${Math.min(value, 100)}%` }}
        />
      </div>
      {showLabel && (
        <span className="text-[11px] text-[#77796E] font-medium w-8 text-right shrink-0">
          {value}%
        </span>
      )}
    </div>
  );
}
