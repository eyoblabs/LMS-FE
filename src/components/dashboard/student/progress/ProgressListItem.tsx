"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useI18n, formatStudentNumber } from "@/i18n";
import { CourseProgressItem } from "@/types/student";

interface ProgressListItemProps {
  item: CourseProgressItem;
}

export function ProgressListItem({ item }: ProgressListItemProps) {
  const { t, language } = useI18n();

  const complete = formatStudentNumber(item.completionPercent, language);
  const statText = item.gradeAverage
    ? t("studentProgress.statCompleteAverage", {
        complete,
        average: item.gradeAverage,
      })
    : item.attendancePercent
      ? t("studentProgress.statCompleteAttendance", {
          complete,
          attendance: formatStudentNumber(item.attendancePercent, language),
        })
      : t("studentProgress.statCompleteOnly", { complete });

  return (
    <Link
      href={item.courseHref || `/dashboard/courses`}
      className="px-5 sm:px-7 py-4 sm:py-5 flex items-center justify-between gap-4 group hover:bg-[#FAF9F5] dark:hover:bg-[#1F271A] transition-colors"
    >
      <div className="flex items-center gap-4">
        {/* Number Box */}
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#EFF4EC] dark:bg-[#202B1D] text-[#3D5632] dark:text-[#A0C093] flex items-center justify-center font-bold text-xs sm:text-sm shrink-0">
          {item.number}
        </div>

        {/* Course Info */}
        <div>
          <h3 className="font-bold text-sm sm:text-base text-[#1E231B] dark:text-[#F3F5EE] group-hover:text-[#263622] dark:group-hover:text-[#A0C093] transition-colors leading-snug">
            {item.title}
          </h3>
          <p className="text-xs text-[#7A8272] dark:text-[#8D9685] mt-0.5">
            {statText}
          </p>
        </div>
      </div>

      {/* Trailing Arrow */}
      <ArrowRight className="w-4 h-4 text-[#7A8272] dark:text-[#8D9685] group-hover:text-[#1E231B] dark:group-hover:text-[#F3F5EE] group-hover:translate-x-1 transition-all shrink-0" />
    </Link>
  );
}
