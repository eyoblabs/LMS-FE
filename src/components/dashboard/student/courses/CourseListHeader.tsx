"use client";

import React from "react";

export function CourseListHeader() {
  return (
    <div className="space-y-1">
      <span className="text-[11px] font-semibold uppercase tracking-widest text-[#858C7E] dark:text-[#9BA294]">
        My learning
      </span>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1A2016] dark:text-[#ECF0E7]">
        My courses
      </h1>
      <p className="text-xs text-[#707669] dark:text-[#A4AB9D]">
        Keep moving through the work that matters this term.
      </p>
    </div>
  );
}
