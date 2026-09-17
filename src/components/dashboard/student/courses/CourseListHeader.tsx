"use client";

import React from "react";
import { useI18n } from "@/i18n";

export function CourseListHeader({ count }: { count?: number }) {
  const { t } = useI18n();
  const summary =
    typeof count === "number"
      ? t(
          count === 1 ? "studentCourses.countSingular" : "studentCourses.countPlural",
          { n: count },
        )
      : null;

  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div className="space-y-1">
        <span className="text-[11px] font-semibold uppercase tracking-widest text-[#858C7E] dark:text-[#9BA294]">
          {t("studentCourses.eyebrow")}
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1A2016] dark:text-[#ECF0E7]">
          {t("studentCourses.title")}
        </h1>
        <p className="text-xs text-[#707669] dark:text-[#A4AB9D]">
          {t("studentCourses.subtitle")}
        </p>
      </div>
      {summary && (
        <span className="text-xs font-semibold text-[#707669] dark:text-[#A4AB9D] pb-0.5">
          {summary}
        </span>
      )}
    </div>
  );
}