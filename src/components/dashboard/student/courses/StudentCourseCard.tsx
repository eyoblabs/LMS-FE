"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Clock3,
  PlayCircle,
  RotateCcw,
} from "lucide-react";
import { useI18n, type TranslationKey } from "@/i18n";
import { useStudentCourseViewStore } from "@/stores/student/useStudentCourseViewStore";
import type { StudentCourseItem } from "@/types/student/courseDetail";
import { cn } from "@/lib/utils";

const STATUS_BADGE: Record<
  StudentCourseItem["status"],
  { labelKey: TranslationKey; className: string; icon: typeof Clock3 }
> = {
  in_progress: {
    labelKey: "studentCourses.statusInProgress",
    className: "bg-[#30402C] text-[#E7C77E]",
    icon: PlayCircle,
  },
  not_started: {
    labelKey: "studentCourses.statusNotStarted",
    className: "bg-[#EFEDE2] text-[#5C6357] dark:bg-[#2B3226] dark:text-[#A4AB9D]",
    icon: Clock3,
  },
  completed: {
    labelKey: "studentCourses.statusCompleted",
    className: "bg-[#40572D] text-white",
    icon: CheckCircle2,
  },
};

const CTA_LABEL: Record<StudentCourseItem["status"], TranslationKey> = {
  in_progress: "studentCourses.continueLearning",
  not_started: "studentCourses.startCourse",
  completed: "studentCourses.reviewCourse",
};

const PLACEHOLDER_PALETTE = [
  "from-[#2B3C26] to-[#44583E]",
  "from-[#253F2A] to-[#3A5A34]",
  "from-[#33502C] to-[#556B3A]",
];

export function StudentCourseCard({ course }: { course: StudentCourseItem }) {
  const { t } = useI18n();
  const toggleSaved = useStudentCourseViewStore((s) => s.toggleSaved);
  const placeholderClass =
    PLACEHOLDER_PALETTE[
      course.id.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0) % PLACEHOLDER_PALETTE.length
    ];
  const badge = STATUS_BADGE[course.status];
  const BadgeIcon = badge.icon;

  return (
    <article className="flex flex-col rounded-2xl overflow-hidden border border-[#E7E5DB] dark:border-[#2C3425] bg-white dark:bg-[#1C2218] shadow-2xs hover:border-[#D0CDC0] dark:hover:border-[#3C4733] transition-all group">
      {/* Thumbnail */}
      <div className="relative h-44 bg-[#44583E] dark:bg-[#2B3C26] overflow-hidden">
        {course.thumbnail ? (
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <Image
              src={course.thumbnail}
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover"
            />
          </div>
        ) : (
          <div
            className={cn(
              "absolute inset-0 flex items-center justify-center select-none bg-gradient-to-br",
              placeholderClass,
            )}
          >
            <div className="px-5 py-2 rounded-full border-2 border-[#D9A441]/50 bg-[#354830]/60 backdrop-blur-xs flex items-center gap-2 text-[#E7C77E] tracking-widest font-black text-xl uppercase shadow-inner group-hover:scale-105 transition-transform duration-300">
              <span>{course.badge ?? course.category ?? "Course"}</span>
            </div>
          </div>
        )}

        {/* Saved toggle */}
        <button
          type="button"
          aria-label={t(course.isSaved ? "studentCourses.unsaveCourse" : "studentCourses.saveCourse", { title: course.title })}
          aria-pressed={course.isSaved}
          onClick={() => toggleSaved(course.id)}
          className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 dark:bg-[#1C2218]/90 text-[#1C2018] dark:text-[#ECF0E7] shadow-sm backdrop-blur-xs transition-colors hover:bg-white dark:hover:bg-[#2C3425] cursor-pointer"
        >
          {course.isSaved ? (
            <BookmarkCheck className="h-4 w-4 text-[#D9A441]" strokeWidth={2.5} />
          ) : (
            <Bookmark className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-[#707669] dark:text-[#A4AB9D] font-medium block truncate">
              {course.instructor || course.department}
            </span>
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold shrink-0",
                badge.className,
              )}
            >
              <BadgeIcon className="h-3 w-3" />
              {t(badge.labelKey)}
            </span>
          </div>
          <h3 className="text-base font-bold text-[#1B2117] dark:text-[#ECF0E7] leading-snug">
            {course.title}
          </h3>
        </div>

        {/* Progress */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold text-[#2A3B24] dark:text-[#A9DD9C]">
            <div className="flex-1 h-1.5 rounded-full bg-[#E5E2D5] dark:bg-[#2F3727] overflow-hidden mr-3">
              <div
                className="h-full bg-[#416834] rounded-full transition-all duration-500"
                style={{ width: `${course.progressPercent}%` }}
              />
            </div>
            <span className="tabular-nums">{course.progressPercent}%</span>
          </div>
          {course.currentLesson && (
            <p className="text-[11px] text-[#7A8172] dark:text-[#9DA495] truncate">
              {course.currentLesson}
            </p>
          )}
        </div>

        {/* Action Button */}
        <Link
          href={`/dashboard/courses/${course.id}`}
          aria-label={t("studentCourses.resumeLabel", { title: course.title })}
          className="w-full py-2.5 px-4 rounded-xl bg-[#283922] text-white hover:bg-[#344A2C] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-xs"
        >
          {course.status === "in_progress" ? (
            <RotateCcw className="w-3.5 h-3.5" />
          ) : course.status === "not_started" ? (
            <PlayCircle className="w-3.5 h-3.5" />
          ) : (
            <ArrowRight className="w-3.5 h-3.5" />
          )}
          <span>{t(CTA_LABEL[course.status])}</span>
        </Link>
      </div>
    </article>
  );
}