"use client";

import React from "react";
import Link from "next/link";
import { Play, FileText, Music, Check, Lock } from "lucide-react";
import { formatStudentNumber, useI18n } from "@/i18n";
import type { BackendCourseLesson } from "@/types/student/courseDetail";
import { useCourseTabDataStore } from "@/stores/student/useStudentCourseViewStore";

interface ContentPanelProps {
  lessons: BackendCourseLesson[];
  courseId: string;
}

export function ContentPanel({ lessons, courseId }: ContentPanelProps) {
  const { t, language } = useI18n();
  const { isLoadingCourse } = useCourseTabDataStore();

  if (isLoadingCourse) {
    return (
      <div className="space-y-2" aria-busy="true">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-14 rounded-xl bg-[#F0EDE2] dark:bg-[#283121] animate-pulse" />
        ))}
      </div>
    );
  }

  if (!lessons || lessons.length === 0) {
    return (
      <div className="p-10 text-center space-y-2">
        <FileText className="w-8 h-8 text-[#9EA695] mx-auto" />
        <h3 className="text-sm font-semibold text-[#1B2117] dark:text-[#EAEFE6]">
          {t("studentCourseDetail.contentEmptyTitle")}
        </h3>
        <p className="text-xs text-[#7A8172] dark:text-[#8D9685]">
          {t("studentCourseDetail.contentEmptyBody")}
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-[#1A2117] border border-[#E8E6DC] dark:border-[#2D3528] rounded-2xl overflow-hidden shadow-2xs">
      <div className="p-5 border-b border-[#E8E6DC] dark:border-[#2D3528]">
        <h3 className="text-sm font-bold text-[#1B2117] dark:text-[#EAEFE6]">
          {t("studentCourseDetail.contentTitle")}
        </h3>
        <p className="text-[10px] text-[#7A8172] dark:text-[#8D9685] mt-0.5">
          {t(
            lessons.length === 1
              ? "studentCourseDetail.lessonCountSingular"
              : "studentCourseDetail.lessonCountPlural",
            { n: formatStudentNumber(lessons.length, language) },
          )}
        </p>
      </div>

      <div className="divide-y divide-[#E8E6DC] dark:divide-[#2D3528]">
        {lessons.map((lesson, index) => (
          <Link
            key={lesson.id}
            href={`/dashboard/courses/${courseId}/learn`}
            className="group flex items-center gap-4 p-4 sm:px-5 hover:bg-[#F9FBF6] dark:hover:bg-[#1F271B] transition-colors"
          >
            <div className="w-8 h-8 shrink-0 rounded-md bg-[#EEF2E8] dark:bg-[#232B1E] flex items-center justify-center text-xs font-bold text-[#30402C] dark:text-[#A4C294]">
              {index + 1}
            </div>

            <div className="flex-1 min-w-0">
              <h4 className="text-xs sm:text-sm font-medium text-[#1E231B] dark:text-[#ECEFE6] group-hover:text-[#263622] dark:group-hover:text-[#CBE3B7] transition-colors truncate">
                {lesson.title}
              </h4>
              <div className="flex items-center gap-2 mt-0.5">
                {lesson.durationSeconds != null && (
                  <span className="text-[10px] text-[#7A8272] dark:text-[#8D9685]">
                    {t("studentCommon.minutesShort", {
                      n: formatStudentNumber(Math.ceil(lesson.durationSeconds / 60), language),
                    })}
                  </span>
                )}
                {lesson.isPreview && (
                  <span className="text-[10px] font-semibold text-[#416834] dark:text-[#88C57C] bg-[#E7EFE1] dark:bg-[#24331F] px-1.5 py-0.5 rounded-full">
                    {t("studentCourseDetail.previewBadge")}
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {lesson.videoUrl && (
                <Play className="w-3.5 h-3.5 text-[#7A8172] dark:text-[#9DA495]" />
              )}
              {lesson.audioUrl && (
                <Music className="w-3.5 h-3.5 text-[#7A8172] dark:text-[#9DA495]" />
              )}
              {lesson.pdfUrl && (
                <FileText className="w-3.5 h-3.5 text-[#7A8172] dark:text-[#9DA495]" />
              )}
            </div>

            {index === 0 ? (
              <Check className="w-3.5 h-3.5 text-[#3B5E2F] dark:text-[#88C57C] shrink-0" />
            ) : index > lessons.length * 0.6 ? (
              <Lock className="w-3.5 h-3.5 text-[#A0A798] dark:text-[#6E7566] shrink-0" />
            ) : null}
          </Link>
        ))}
      </div>
    </div>
  );
}
