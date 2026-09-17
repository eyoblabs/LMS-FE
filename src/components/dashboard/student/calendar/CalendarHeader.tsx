"use client";

import React from "react";

export function CalendarHeader() {
  return (
    <div className="space-y-1 mb-6">
      <span className="text-[11px] font-semibold tracking-wider text-[#5A6E4F] dark:text-[#8AA87A] uppercase">
        LEARNING SCHEDULE
      </span>
      <h1 className="text-2xl sm:text-3xl font-bold text-[#1E231B] dark:text-[#F3F5EE] tracking-tight">
        Calendar
      </h1>
      <p className="text-sm text-[#666D5D] dark:text-[#9EA894]">
        Classes, deadlines, assessments, and program events in one place.
      </p>
    </div>
  );
}
