"use client";

import React from "react";
import { CourseCardGridSkeleton } from "./CourseCardGridSkeleton";

export function CoursesPageSkeleton() {
  return (
    <div className="space-y-6 pb-12" aria-busy="true">
      {/* Header Skeleton */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="h-7 w-48 rounded-lg bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
          <div className="h-4 w-72 rounded bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
        </div>
        <div className="h-10 w-36 rounded-xl bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
      </div>

      {/* Tabs Skeleton */}
      <div className="flex gap-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="h-8 w-24 rounded-full bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse"
          />
        ))}
      </div>

      {/* Course Cards Grid Skeleton */}
      <CourseCardGridSkeleton count={6} />
    </div>
  );
}
