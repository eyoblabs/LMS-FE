"use client";

import React, { useCallback, useRef } from "react";
import { useI18n, type TranslationKey } from "@/i18n";
import { COURSE_FILTER_KEYS } from "@/lib/student-course-filters";
import type { CourseListFilter } from "@/types/student/courseDetail";
import { cn } from "@/lib/utils";

const FILTER_LABEL_KEYS: Record<CourseListFilter, TranslationKey> = {
  all: "studentCourses.tabAll",
  in_progress: "studentCourses.tabInProgress",
  not_started: "studentCourses.tabNotStarted",
  completed: "studentCourses.tabCompleted",
  saved: "studentCourses.tabSaved",
};

const FILTER_ARIA_KEYS: Record<CourseListFilter, TranslationKey> = {
  all: "studentCourses.filterAll",
  in_progress: "studentCourses.filterInProgress",
  not_started: "studentCourses.filterNotStarted",
  completed: "studentCourses.filterCompleted",
  saved: "studentCourses.filterSaved",
};

interface CourseFilterTabsProps {
  active: CourseListFilter;
  counts: Record<CourseListFilter, number>;
  onChange: (filter: CourseListFilter) => void;
}

export function CourseFilterTabs({ active, counts, onChange }: CourseFilterTabsProps) {
  const { t } = useI18n();
  const tabRefs = useRef<Partial<Record<CourseListFilter, HTMLButtonElement | null>>>({});

  const selectTab = useCallback(
    (filter: CourseListFilter) => {
      onChange(filter);
      tabRefs.current[filter]?.focus();
    },
    [onChange],
  );

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next: CourseListFilter | null = null;
    if (event.key === "ArrowRight") {
      next = COURSE_FILTER_KEYS[(index + 1) % COURSE_FILTER_KEYS.length];
    } else if (event.key === "ArrowLeft") {
      next = COURSE_FILTER_KEYS[(index - 1 + COURSE_FILTER_KEYS.length) % COURSE_FILTER_KEYS.length];
    } else if (event.key === "Home") {
      next = COURSE_FILTER_KEYS[0];
    } else if (event.key === "End") {
      next = COURSE_FILTER_KEYS[COURSE_FILTER_KEYS.length - 1];
    }

    if (next) {
      event.preventDefault();
      selectTab(next);
    }
  };

  return (
    <div
      role="tablist"
      aria-label={t("studentCourses.title")}
      className="flex items-center gap-4 sm:gap-6 border-b border-[#EAE7DC] dark:border-[#2C3425] text-xs font-semibold overflow-x-auto scrollbar-none"
    >
      {COURSE_FILTER_KEYS.map((key, index) => {
        const isActive = active === key;
        return (
          <button
            key={key}
            ref={(el) => {
              tabRefs.current[key] = el;
            }}
            type="button"
            role="tab"
            id={`course-filter-${key}`}
            aria-selected={isActive}
            aria-controls="course-results"
            aria-label={t(FILTER_ARIA_KEYS[key])}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(key)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={cn(
              "pb-3 whitespace-nowrap transition-colors relative cursor-pointer flex items-center gap-2",
              isActive
                ? "text-[#1C2018] dark:text-[#ECF0E7] font-bold"
                : "text-[#757C6D] dark:text-[#9EA595] hover:text-[#1C2018] dark:hover:text-white",
            )}
          >
            {t(FILTER_LABEL_KEYS[key])}
            <span
              aria-hidden="true"
              className={cn(
                "rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums transition-colors",
                isActive
                  ? "bg-[#D9A441]/20 text-[#85702C] dark:text-[#E7C77E]"
                  : "bg-[#EFEDE2] dark:bg-[#2B3226] text-[#8A907F] dark:text-[#A4AB9D]",
              )}
            >
              {counts[key]}
            </span>
            {isActive && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1C2018] dark:bg-[#ECF0E7] rounded-full" />
            )}
          </button>
        );
      })}
    </div>
  );
}