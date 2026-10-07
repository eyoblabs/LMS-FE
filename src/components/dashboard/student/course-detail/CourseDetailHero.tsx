"use client";

import React from "react";
import Link from "next/link";
import { Play, Star } from "lucide-react";
import { formatStudentNumber, useI18n } from "@/i18n";
import { CourseDetailFull } from "@/types/student/courseDetail";

interface CourseDetailHeroProps {
  detail: CourseDetailFull;
  onReviewClick?: () => void;
}

export function CourseDetailHero({ detail, onReviewClick }: CourseDetailHeroProps) {
  const { t, language } = useI18n();

  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-[#1C2218] border border-[#E7E5DB] dark:border-[#2C3425] shadow-2xs">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
          {/* Course Thumbnail */}
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl bg-[#41563B] dark:bg-[#2B3E26] shrink-0 shadow-xs" />

          {/* Details */}
          <div className="space-y-2">
            <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#F2EDE2] dark:bg-[#342D1C] text-[#7A6330] dark:text-[#E2BD63]">
              {detail.badge}
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1A2016] dark:text-[#ECF0E7]">
              {detail.title}
            </h1>
            <p className="text-xs text-[#707669] dark:text-[#A4AB9D]">
              {detail.instructor} · {detail.department}
            </p>
            <p className="text-xs text-[#6F7567] dark:text-[#9DA494] max-w-xl leading-relaxed">
              {detail.description}
            </p>

            {/* Progress */}
            <div className="flex items-center gap-3 pt-1 max-w-md">
              <div className="flex-1 h-1.5 rounded-full bg-[#E5E2D5] dark:bg-[#2F3727] overflow-hidden">
                <div
                  className="h-full bg-[#416834] rounded-full transition-all duration-500"
                  style={{ width: `${detail.progressPercent}%` }}
                />
              </div>
              <span className="text-xs font-bold text-[#2A3B24] dark:text-[#A9DD9C] shrink-0">
                {t("studentCourseDetail.percentComplete", {
                  n: formatStudentNumber(detail.progressPercent, language),
                })}
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 shrink-0 self-end md:self-center">
          <Link
            href={`/dashboard/courses/${detail.id}/learn`}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#283922] text-white hover:bg-[#344A2C] text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-xs"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{t("studentCourseDetail.continueLearning")}</span>
          </Link>
          {onReviewClick && (
            <button
              type="button"
              onClick={onReviewClick}
              className="w-full sm:w-auto px-4 py-3 rounded-xl border border-[#D9A441] bg-[#D9A441]/10 text-[#7A6330] dark:text-[#E2BD63] hover:bg-[#D9A441]/20 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Star className="w-3.5 h-3.5 fill-[#D9A441] text-[#D9A441]" />
              <span>Rate Course</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
