"use client";

import React from "react";
import { useI18n } from "@/i18n";

export function CourseCardGridSkeleton({ count = 3 }: { count?: number }) {
  const { t } = useI18n();

  return (
    <div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      aria-busy="true"
      aria-label={t("studentDashboard.loadingCourses")}
    >
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="rounded-2xl overflow-hidden border border-[#E7E5DB] dark:border-[#2C3425] bg-white dark:bg-[#1C2218] shadow-2xs"
        >
          <div className="h-44 bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
          <div className="p-5 space-y-3">
            <div className="h-2.5 w-1/2 rounded bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
            <div className="h-3.5 w-3/4 rounded bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
            <div className="h-1.5 w-full rounded bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse" />
            <div className="h-9 w-full rounded-xl bg-[#E9E7DB] dark:bg-[#242B1F] animate-pulse mt-2" />
          </div>
        </div>
      ))}
    </div>
  );
}