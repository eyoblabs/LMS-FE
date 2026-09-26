"use client";

import React from "react";
import { BookOpen, Video, Music, FileText, Clock } from "lucide-react";
import { AdminCourse } from "@/types/admin/courses";
import { useI18n, formatNumber } from "@/i18n";

interface CourseDrawerLessonsTabProps {
  course: AdminCourse;
}

export function CourseDrawerLessonsTab({ course }: CourseDrawerLessonsTabProps) {
  const { t, language } = useI18n();
  const lessons = course.lessons || [];

  const formatDuration = (seconds: number) =>
    t("adminCourses.lessonDuration", {
      m: formatNumber(Math.floor(seconds / 60), language),
      s: formatNumber(seconds % 60, language).padStart(2, "0"),
    });

  return (
    <div className="space-y-3 font-manrope text-xs">
      <div className="flex items-center justify-between">
        <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694]">
          {t("adminCourses.curriculumLessons", { n: formatNumber(lessons.length, language) })}
        </h4>
      </div>

      {lessons.length > 0 ? (
        <div className="space-y-2">
          {lessons.map((lesson, idx) => (
            <div
              key={lesson.id}
              className="p-3 rounded-xl bg-[#F8F7F0] dark:bg-[#131911] border border-[#E0DED4] dark:border-[#2D3A27] flex items-center justify-between gap-3 text-xs"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-6 h-6 rounded-lg bg-[#E8E6DC] dark:bg-[#2A3624] text-[#8C6218] dark:text-[#F3CA7E] font-bold text-xs flex items-center justify-center shrink-0">
                  {lesson.order ?? idx + 1}
                </span>
                <div className="min-w-0">
                  <span className="font-semibold text-[#1E281C] dark:text-[#ECE9DD] block truncate">
                    {lesson.title}
                  </span>
                  <div className="flex items-center gap-2 text-[10px] text-[#7B8573] dark:text-[#9DA694] mt-0.5">
                    {lesson.durationSeconds > 0 && (
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {formatDuration(lesson.durationSeconds)}
                      </span>
                    )}
                    {lesson.isPreview && (
                      <span className="px-1.5 py-0.2 rounded-md bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-300 font-bold">
                        {t("adminCourses.preview")}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-[#7A8272] shrink-0">
                {lesson.videoUrl && (
                  <span title={t("adminCourses.videoAvailable")}>
                    <Video className="w-4 h-4 text-emerald-600" />
                  </span>
                )}
                {lesson.audioUrl && (
                  <span title={t("adminCourses.chantAudioAvailable")}>
                    <Music className="w-4 h-4 text-amber-600" />
                  </span>
                )}
                {lesson.pdfUrl && (
                  <span title={t("adminCourses.documentAvailable")}>
                    <FileText className="w-4 h-4 text-blue-600" />
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-8 text-center bg-[#F8F7F0] dark:bg-[#131911] rounded-xl border border-[#E0DED4] dark:border-[#2D3A27]">
          <BookOpen className="w-8 h-8 mx-auto text-[#7A8272] opacity-40 mb-1" />
          <p className="text-xs text-[#7B8573] dark:text-[#9DA694]">
            {t("adminCourses.noLessonsYet")}
          </p>
        </div>
      )}
    </div>
  );
}
