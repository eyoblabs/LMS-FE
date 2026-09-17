"use client";

import React from "react";

export function ProgressHeader() {
  return (
    <div className="space-y-1">
      <span className="text-[11px] font-semibold tracking-wider text-[#7A8272] dark:text-[#8D9685] uppercase">
        LEARNING ANALYTICS
      </span>
      <h1 className="text-2xl sm:text-3xl font-bold text-[#1E231B] dark:text-[#F3F5EE] tracking-tight">
        Progress
      </h1>
      <p className="text-xs sm:text-sm text-[#666D5D] dark:text-[#9EA894]">
        A clear picture of your academic progression across this term.
      </p>
    </div>
  );
}
