"use client";

import React from "react";
import { GraduationCap } from "lucide-react";
import { useI18n, type TranslationKey } from "@/i18n";
import type { CourseListFilter } from "@/types/student/courseDetail";

const EMPTY_KEYS: Record<CourseListFilter, { title: TranslationKey; body: TranslationKey }> = {
  all: { title: "studentCourses.emptyAllTitle", body: "studentCourses.emptyAllBody" },
  in_progress: {
    title: "studentCourses.emptyInProgressTitle",
    body: "studentCourses.emptyInProgressBody",
  },
  not_started: {
    title: "studentCourses.emptyNotStartedTitle",
    body: "studentCourses.emptyNotStartedBody",
  },
  completed: {
    title: "studentCourses.emptyCompletedTitle",
    body: "studentCourses.emptyCompletedBody",
  },
  saved: { title: "studentCourses.emptySavedTitle", body: "studentCourses.emptySavedBody" },
};

export function CourseEmptyState({ filter }: { filter: CourseListFilter }) {
  const { t } = useI18n();
  const keys = EMPTY_KEYS[filter];

  return (
    <div
      role="status"
      className="py-16 flex flex-col items-center text-center px-6 border border-dashed border-[#D8D8CC] dark:border-[#2C3425] rounded-2xl bg-white/60 dark:bg-[#1A2016]/40"
    >
      <span className="h-12 w-12 rounded-2xl bg-[#EFEDE2] dark:bg-[#2B3226] flex items-center justify-center">
        <GraduationCap className="h-6 w-6 text-[#8A907F] dark:text-[#A4AB9D]" />
      </span>
      <h3 className="mt-3 text-base font-semibold text-[#38452E] dark:text-[#DCE3CD]">
        {t(keys.title)}
      </h3>
      <p className="mt-1 text-xs text-[#77796E] dark:text-[#9DA495] max-w-sm leading-relaxed">
        {t(keys.body)}
      </p>
    </div>
  );
}