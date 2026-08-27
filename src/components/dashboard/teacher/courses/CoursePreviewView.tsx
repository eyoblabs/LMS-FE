"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  LayoutTemplate,
  Clock,
  Users,
  Star,
  BookOpen,
  FileText,
  Eye,
} from "lucide-react";
import { useTeacherCoursesStore } from "@/stores/teacher";
import { statusChipClass } from "./courseLifecycle";
import { TeacherLesson } from "@/types/teacher";
import { useI18n } from "@/i18n";

interface CoursePreviewViewProps {
  courseId: string;
}

const formatDuration = (seconds?: number) => {
  if (!seconds || seconds <= 0) return null;
  const minutes = Math.round(seconds / 60);
  return minutes >= 60 ? `${Math.floor(minutes / 60)}h ${minutes % 60}m` : `${minutes} min`;
};

/**
 * Full-page, read-only course preview — what a student would see.
 * Separate from the Course Builder (the editing workspace) so the
 * 3-dot menu actions never collide.
 */
export function CoursePreviewView({ courseId }: CoursePreviewViewProps) {
  const { t } = useI18n();
  const { courseDetail, lessons, isDetailLoading, fetchCourseDetail, resetDetail } =
    useTeacherCoursesStore();

  useEffect(() => {
    let cancelled = false;
    fetchCourseDetail(courseId).then(() => {
      // A late response arriving after unmount must not repopulate the store.
      if (cancelled) resetDetail();
    });
    return () => {
      cancelled = true;
      resetDetail();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseId]);

  const totalDuration = lessons.reduce((acc, l) => acc + (l.durationSeconds || 0), 0);
  const chipClass = statusChipClass(courseDetail?.status);

  if (isDetailLoading) {
    return (
      <div className="content p-4 sm:p-6 space-y-6" aria-busy="true" aria-label="Loading course preview">
        <div className="h-56 rounded-2xl bg-[#EFEEE7] animate-pulse" />
        <div className="h-8 w-2/3 rounded-lg bg-[#EFEEE7] animate-pulse" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-14 rounded-xl bg-[#F5F4EE] animate-pulse" />
            ))}
          </div>
          <div className="h-64 rounded-2xl bg-[#EFEEE7] animate-pulse" />
        </div>
      </div>
    );
  }

  if (!courseDetail) {
    return (
      <div className="content p-4 sm:p-6">
        <div className="py-16 text-center bg-white border border-dashed border-[#D8D8CC] rounded-2xl">
          <p className="font-bricolage text-base font-semibold text-[#38452E]">
            {t("coursePreview.loadError")}
          </p>
          <p className="text-xs text-[#77796E] mt-1.5">
            {t("coursePreview.deletedNote")}{" "}
            <Link href="/dashboard/teacher/courses" className="font-bold text-[#40572D] underline underline-offset-2">
              {t("coursePreview.backToCourses")}
            </Link>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="content p-4 sm:p-6 space-y-6 animate-fadeIn">
      {/* Top bar */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <Link
          href="/dashboard/teacher/courses"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#40572D] hover:underline underline-offset-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {t("coursePreview.myCourses")}
        </Link>
        <Link
          href={`/dashboard/teacher/courses/${courseId}`}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#30402C] text-white font-bold text-xs rounded-xl hover:bg-[#42563A] transition-colors shadow-sm"
        >
          <LayoutTemplate className="w-4 h-4" />
          {t("coursePreview.editInBuilder")}
        </Link>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl border border-[#E8E6DC]">
        <div
          className="h-48 sm:h-60 bg-cover bg-center"
          style={{
            backgroundColor: "#2D3F28",
            backgroundImage: `linear-gradient(to top, rgba(24,34,20,0.85), rgba(24,34,20,0.15)), url(${courseDetail.thumbnail || ""})`,
          }}
        >
          <div className="h-full flex flex-col justify-end p-5 sm:p-7">
            <div className="flex items-center gap-2 mb-3 flex-wrap">
              <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${chipClass}`}>
                ● {courseDetail.status}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/90 text-[#292907] text-[11px] font-bold">
                {courseDetail.category}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-white text-[11px] font-bold backdrop-blur-sm">
                {courseDetail.level}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-white leading-tight max-w-3xl">
              {courseDetail.title}
            </h1>
            {courseDetail.titleAmharic && (
              <p className="text-sm text-white/80 mt-1">{courseDetail.titleAmharic}</p>
            )}
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Curriculum */}
        <div className="lg:col-span-2 bg-white border border-[#E8E6DC] rounded-2xl p-5 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bricolage text-base font-bold text-[#292907]">{t("coursePreview.curriculum")}</h2>
            <span className="text-xs font-semibold text-[#77796E]">
              {lessons.length} {lessons.length === 1 ? t("coursePreview.lesson") : t("coursePreview.lessons")}
              {totalDuration > 0 && ` · ${formatDuration(totalDuration)} total`}
            </span>
          </div>

          {lessons.length === 0 ? (
            <div className="py-10 text-center border border-dashed border-[#D8D8CC] rounded-xl bg-[#FBFBF5]">
              <BookOpen className="w-8 h-8 text-[#A1A397] mx-auto mb-2" aria-hidden="true" />
              <p className="text-sm font-semibold text-[#38452E]">{t("coursePreview.noLessons")}</p>
              <p className="text-xs text-[#77796E] mt-1">
                {t("coursePreview.noLessonsHint")}
              </p>
            </div>
          ) : (
            <ol className="divide-y divide-[#EFEEE7] border border-[#EFEEE7] rounded-xl overflow-hidden">
              {lessons.map((lesson: TeacherLesson, idx: number) => {
                const duration = formatDuration(lesson.durationSeconds);
                return (
                  <li key={lesson.id} className="flex items-center gap-3 px-4 py-3.5 bg-white hover:bg-[#FAF9F3] transition-colors">
                    <span className="w-7 h-7 rounded-full bg-[#EFF2E5] text-[#477337] text-[11px] font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <FileText className="w-4 h-4 text-[#77796E] shrink-0" aria-hidden="true" />
                    <span className="text-sm font-semibold text-[#292907] truncate flex-1">
                      {lesson.title}
                    </span>
                    {lesson.isPreview && (
                      <span className="px-2 py-0.5 rounded-full bg-[#F6E9C6] text-[#916818] text-[10px] font-bold shrink-0 hidden sm:inline-flex items-center gap-1">
                        <Eye /> {t("coursePreview.freePreview")}
                      </span>
                    )}
                    {duration && (
                      <span className="text-xs text-[#77796E] flex items-center gap-1 shrink-0">
                        <Clock className="w-3.5 h-3.5" /> {duration}
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          )}
        </div>

        {/* At a glance */}
        <aside className="bg-white border border-[#E8E6DC] rounded-2xl p-5 sm:p-6 lg:sticky lg:top-4">
          <h2 className="font-bricolage text-base font-bold text-[#292907] mb-4">{t("coursePreview.atGlance")}</h2>
          <dl className="space-y-3 text-xs">
            <div className="flex justify-between items-center">
              <dt className="text-[#77796E] font-medium">{t("coursePreview.price")}</dt>
              <dd className="font-bold text-[#292907]">{courseDetail.price}</dd>
            </div>
            <div className="flex justify-between items-center">
              <dt className="text-[#77796E] font-medium flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" /> {t("coursePreview.students")}
              </dt>
              <dd className="font-bold text-[#292907]">{courseDetail.students}</dd>
            </div>
            <div className="flex justify-between items-center">
              <dt className="text-[#77796E] font-medium flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5 text-[#B58127]" /> {t("coursePreview.rating")}
              </dt>
              <dd className="font-bold text-[#292907]">{courseDetail.rating || t("coursePreview.newLabel")}</dd>
            </div>
            <div className="flex justify-between items-center">
              <dt className="text-[#77796E] font-medium flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" /> {t("coursePreview.totalContent")}
              </dt>
              <dd className="font-bold text-[#292907]">
                {totalDuration > 0 ? formatDuration(totalDuration) : "—"}
              </dd>
            </div>
            <div className="flex justify-between items-center pt-3 border-t border-[#EFEEE7]">
              <dt className="text-[#77796E] font-medium">{t("coursePreview.language")}</dt>
              <dd className="font-bold text-[#292907]">{courseDetail.language}</dd>
            </div>
            <div className="flex justify-between items-center">
              <dt className="text-[#77796E] font-medium">{t("coursePreview.lastUpdated")}</dt>
              <dd className="font-bold text-[#292907]">
                {new Date(courseDetail.updatedAt).toLocaleDateString()}
              </dd>
            </div>
          </dl>
        </aside>
      </section>
    </div>
  );
}
