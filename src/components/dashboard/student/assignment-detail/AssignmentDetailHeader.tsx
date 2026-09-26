"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { formatStudentLongDate, useI18n } from "@/i18n";

interface AssignmentDetailHeaderProps {
  title: string;
  courseTitle: string;
  instructorName: string;
  totalPoints: number;
  dueDate: string;
}

export function AssignmentDetailHeader({
  title,
  courseTitle,
  instructorName,
  totalPoints,
  dueDate,
}: AssignmentDetailHeaderProps) {
  const { t, language } = useI18n();

  // The store ships a pre-composed English course title; map the known one.
  const courseLabel = (value: string): string =>
    value === "Ge'ez Language — Level 1" ? t("studentAssignments.courseTitleGeez") : value;

  return (
    <div className="space-y-4">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-1.5 text-xs text-[#7A8272] dark:text-[#8D9685]">
        <Link
          href="/dashboard/assignments"
          className="hover:text-[#263622] dark:hover:text-[#E8ECE2] transition-colors"
        >
          {t("studentAssignments.breadcrumbRoot")}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-[#A5AC9F]" />
        <span className="text-[#3A4034] dark:text-[#CBD5C0] font-medium truncate max-w-[280px] sm:max-w-md">
          {title}
        </span>
      </nav>

      {/* Due Badge */}
      <div>
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-[#FDE8E8] text-[#C53030] dark:bg-[#3D1D1D] dark:text-[#F87171]">
          {t("studentCourseDetail.dueLabel", { date: formatStudentLongDate(dueDate, language) })}
        </span>
      </div>

      {/* Title & Metadata */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#1E231B] dark:text-[#F3F5EE] tracking-tight">
          {title}
        </h1>
        <p className="text-xs sm:text-sm text-[#7A8272] dark:text-[#8D9685] mt-1">
          {courseLabel(courseTitle)} · {instructorName} ·{" "}
          {t("studentAssignments.pointsSuffix", { n: totalPoints })}
        </p>
      </div>

      <div className="border-b border-[#E8E6DC] dark:border-[#2D3528]" />
    </div>
  );
}
