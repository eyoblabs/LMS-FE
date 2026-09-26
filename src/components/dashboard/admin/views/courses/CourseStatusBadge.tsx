"use client";

import React from "react";
import { CourseStatus } from "@/types/admin/courses";
import { useI18n } from "@/i18n";
import { COURSE_STATUS_KEY } from "@/i18n/status";

interface CourseStatusBadgeProps {
  status: CourseStatus;
  size?: "sm" | "md";
}

export function CourseStatusBadge({ status, size = "sm" }: CourseStatusBadgeProps) {
  const { t } = useI18n();
  const styles: Record<CourseStatus, { bg: string; text: string; dot: string }> = {
    Published: {
      bg: "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800/50",
      text: "text-emerald-700 dark:text-emerald-300",
      dot: "bg-emerald-500",
    },
    "In Review": {
      bg: "bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800/50",
      text: "text-amber-700 dark:text-amber-300",
      dot: "bg-amber-500 animate-pulse",
    },
    Approved: {
      bg: "bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800/50",
      text: "text-blue-700 dark:text-blue-300",
      dot: "bg-blue-500",
    },
    Draft: {
      bg: "bg-stone-100 dark:bg-stone-800/60 border-stone-200 dark:border-stone-700",
      text: "text-stone-600 dark:text-stone-300",
      dot: "bg-stone-400",
    },
    Archived: {
      bg: "bg-purple-50 dark:bg-purple-950/40 border-purple-200 dark:border-purple-800/50",
      text: "text-purple-700 dark:text-purple-300",
      dot: "bg-purple-500",
    },
  };

  const current = styles[status] || styles.Draft;
  const padding = size === "sm" ? "px-2.5 py-0.5 text-[11px]" : "px-3 py-1 text-xs";

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-semibold rounded-full border shadow-2xs select-none ${current.bg} ${current.text} ${padding}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${current.dot}`} />
      {t(COURSE_STATUS_KEY[status] ?? COURSE_STATUS_KEY.Draft)}
    </span>
  );
}
