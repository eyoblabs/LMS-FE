"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Play, ArrowRight, BookOpen } from "lucide-react";
import { useI18n, formatStudentNumber } from "@/i18n";
import { useStudentDashboardStore } from "@/stores/student/useStudentDashboardStore";
import { cn } from "@/lib/utils";

export function ContinueLearningCard() {
  const { t, language } = useI18n();
  const { data } = useStudentDashboardStore();

  if (!data) return null;

  const item = data.continueLearning;

  if (!item) {
    return (
      <div className="p-6 rounded-2xl bg-white dark:bg-[#1C2218] border border-[#E7E5DB] dark:border-[#2C3425] shadow-2xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-[10px] font-bold tracking-wider uppercase text-[#888F80] dark:text-[#9EA596]">
              {t("studentDashboard.continueEyebrow")}
            </span>
            <h2 className="text-lg font-bold text-[#1B2117] dark:text-[#EAEFE6] mt-0.5">
              {t("studentDashboard.continueTitle")}
            </h2>
          </div>
        </div>
        <div className="p-5 rounded-xl bg-[#FAF9F5] dark:bg-[#20271B] border border-[#EFECE0] dark:border-[#2B3423] text-center">
          <div className="mx-auto w-12 h-12 rounded-2xl bg-[#EFECE2] dark:bg-[#283121] text-[#636C5C] dark:text-[#AAB2A2] flex items-center justify-center mb-3">
            <BookOpen className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-bold text-[#1B2117] dark:text-[#ECF0E7]">
            {t("studentDashboard.continueEmptyTitle")}
          </h3>
          <p className="text-xs text-[#737A6B] dark:text-[#A3AA9C] mt-1">
            {t("studentDashboard.continueEmptyBody")}
          </p>
          <Link
            href="/dashboard/courses"
            className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#283922] text-white hover:bg-[#344A2C] text-xs font-semibold transition-colors shadow-xs"
          >
            <span>{t("studentDashboard.continueMyCourses")}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-[#1C2218] border border-[#E7E5DB] dark:border-[#2C3425] shadow-2xs">
      <div className="flex items-center justify-between mb-4">
        <div>
          <span className="text-[10px] font-bold tracking-wider uppercase text-[#888F80] dark:text-[#9EA596]">
            {t("studentDashboard.continueEyebrow")}
          </span>
          <h2 className="text-lg font-bold text-[#1B2117] dark:text-[#EAEFE6] mt-0.5">
            {t("studentDashboard.continueTitle")}
          </h2>
        </div>
        <Link
          href="/dashboard/courses"
          className="text-xs font-semibold text-[#485040] dark:text-[#C5CCBD] hover:text-[#1F251A] flex items-center gap-1 group"
        >
          <span>{t("studentDashboard.continueMyCourses")}</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>

      <div className="flex flex-col md:flex-row items-start md:items-center gap-5 p-4 rounded-xl bg-[#FAF9F5] dark:bg-[#20271B] border border-[#EFECE0] dark:border-[#2B3423]">
        {/* Thumbnail Preview */}
        <div className="relative w-full md:w-36 h-24 rounded-lg bg-[#44583E] dark:bg-[#2B3C26] overflow-hidden shrink-0 select-none shadow-xs">
          {item.thumbnail ? (
            <Image
              src={item.thumbnail}
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, 160px"
              className="object-cover"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="px-3 py-1.5 rounded-full bg-[#354830]/70 border border-[#D9A441]/40 text-[#E7C77E] text-[10px] font-black uppercase tracking-widest">
                {item.courseTitle.slice(0, 1)}
              </span>
            </div>
          )}
        </div>

        {/* Course Details & Progress */}
        <div className="flex-1 min-w-0 space-y-2 w-full">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#F2EDE2] dark:bg-[#342D1C] text-[#7A6330] dark:text-[#E2BD63]">
              {item.programName ??
                t("studentDashboard.continueLessonsBadge", {
                  completed: item.completedLessons,
                  total: item.totalLessons,
                })}
            </span>
          </div>

          <div>
            <h3 className="text-base font-bold text-[#1B2117] dark:text-[#ECF0E7] truncate">
              {item.courseTitle}
            </h3>
            <p className="text-xs text-[#707769] dark:text-[#A3AA9B] mt-0.5 truncate">
              {/* TODO(i18n): lastAccessedLabel — English label baked by the API, no dictionary key */}
              {item.lastAccessedLabel}
            </p>
          </div>

          <div className="flex items-center gap-3 pt-1">
            <div className="flex-1 h-2 rounded-full bg-[#E5E2D5] dark:bg-[#2F3727] overflow-hidden">
              <div
                className={cn("h-full bg-[#416834] rounded-full transition-all duration-500")}
                style={{ width: `${item.progressPercent}%` }}
              />
            </div>
            <span className="text-xs font-bold text-[#2A3B24] dark:text-[#A9DD9C] shrink-0">
              {formatStudentNumber(item.progressPercent, language)}%
            </span>
          </div>
        </div>

        {/* Continue Action */}
        <Link
          href={`/dashboard/courses/${item.courseId}`}
          className="w-full md:w-auto self-end md:self-center px-5 py-2.5 rounded-xl bg-[#283922] text-white hover:bg-[#344A2C] text-xs font-semibold flex items-center justify-center gap-2 shrink-0 transition-colors shadow-xs"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>{t("studentDashboard.continueCta")}</span>
        </Link>
      </div>
    </div>
  );
}