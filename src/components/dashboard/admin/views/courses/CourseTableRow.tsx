"use client";

import React from "react";
import Image from "next/image";
import { Eye, BookOpen, Users } from "lucide-react";
import { AdminCourse } from "@/types/admin/courses";
import { CourseStatusBadge } from "./CourseStatusBadge";
import { CourseCategoryBadge } from "./CourseCategoryBadge";
import { CourseActionMenu } from "./CourseActionMenu";
import { useI18n, formatNumber, formatStudentDate } from "@/i18n";
import { COURSE_REVIEW_STATUS_KEY } from "@/i18n/status";

interface CourseTableRowProps {
  course: AdminCourse;
  onOpenDrawer: (course: AdminCourse) => void;
  onOpenModal: (
    type: "publish" | "unpublish" | "archive" | "restore" | "approve" | "assignGemgami",
    course: AdminCourse
  ) => void;
}

export function CourseTableRow({ course, onOpenDrawer, onOpenModal }: CourseTableRowProps) {
  const { t, language } = useI18n();
  const teacherName = course.teacherName || t("adminCourses.unassigned");

  const initials = teacherName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const reviewStatusKey = COURSE_REVIEW_STATUS_KEY[course.reviewStatus] ?? "adminCourses.draftPending";

  return (
    <tr
      onClick={() => onOpenDrawer(course)}
      className="group border-b border-[#EBE8DC] dark:border-[#2C3826] hover:bg-[#F8F7F0]/60 dark:hover:bg-[#1E271B]/50 transition-colors cursor-pointer text-xs font-manrope select-none"
    >
      {/* Course Title, Thumbnail & Program */}
      <td className="py-3 px-4">
        <div className="flex items-center gap-3">
          <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-[#E8E6DC] dark:bg-[#2A3624] shrink-0 border border-[#E0DED4] dark:border-[#2D3A27] flex items-center justify-center">
            {course.thumbnail ? (
              <Image src={course.thumbnail} alt={course.title} fill sizes="48px" className="object-cover" />
            ) : (
              <BookOpen className="w-5 h-5 text-[#8C6218] dark:text-[#F3CA7E] opacity-70" />
            )}
          </div>
          <div className="min-w-0 max-w-xs md:max-w-sm">
            <div className="font-bold text-sm text-[#1E281C] dark:text-[#ECE9DD] truncate group-hover:text-[#8C6218] dark:group-hover:text-[#F3CA7E] transition-colors">
              {course.title}
            </div>
            {course.titleAmharic && (
              <div className="text-[11px] text-[#7B8573] dark:text-[#9DA694] truncate">{course.titleAmharic}</div>
            )}
            <div className="text-[10px] text-[#7B8573] dark:text-[#9DA694] mt-0.5 truncate flex items-center gap-1.5">
              <span className="font-semibold text-[#8C6218] dark:text-[#F3CA7E]">
                {course.programName || t("adminCourses.generalCurriculum")}
              </span>
              <span>•</span>
              <span>
                {course.createdAt
                  ? formatStudentDate(course.createdAt, language, {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })
                  : ""}
              </span>
            </div>
          </div>
        </div>
      </td>

      {/* Category & Track */}
      <td className="py-3 px-4">
        <div className="flex flex-col items-start gap-1">
          <CourseCategoryBadge category={course.category} />
          <span className="text-[10px] text-[#7B8573] dark:text-[#9DA694]">
            {t(
              course.courseType === "long_term"
                ? "adminCourses.longTermTrack"
                : "adminCourses.shortTermTrack"
            )}
          </span>
        </div>
      </td>

      {/* Instructor */}
      <td className="py-3 px-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-[#E8E6DC] dark:bg-[#2A3624] text-[#8C6218] dark:text-[#F3CA7E] font-bold text-[10px] flex items-center justify-center shrink-0 border border-[#E0DED4] dark:border-[#2D3A27]">
            {course.teacherAvatar ? (
              <img src={course.teacherAvatar} alt={course.teacherName || t("adminCourses.teacherAlt")} className="w-full h-full rounded-full object-cover" />
            ) : (
              initials
            )}
          </div>
          <div className="min-w-0">
            <div className="font-semibold text-[#1E281C] dark:text-[#ECE9DD] truncate">{teacherName}</div>
            {course.teacherEmail && <div className="text-[10px] text-[#7B8573] dark:text-[#9DA694] truncate">{course.teacherEmail}</div>}
          </div>
        </div>
      </td>

      {/* Governance & Status */}
      <td className="py-3 px-4">
        <div className="flex flex-col items-start gap-1">
          <CourseStatusBadge status={course.status} />
          <span className="text-[10px] text-[#7B8573] dark:text-[#9DA694]">
            {t("adminCourses.gateLabel")} {t(reviewStatusKey)}
          </span>
        </div>
      </td>

      {/* Metrics */}
      <td className="py-3 px-4 whitespace-nowrap">
        <div className="space-y-0.5">
          <div className="flex items-center gap-1.5 font-semibold text-[#1E281C] dark:text-[#ECE9DD]">
            <Users className="w-3.5 h-3.5 text-[#7B8573]" />
            <span>{t("adminCourses.learnersCount", { n: formatNumber(course.students, language) })}</span>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-[#7B8573] dark:text-[#9DA694]">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{t("adminCourses.lessonsCount", { n: formatNumber(course.lessonsCount, language) })}</span>
          </div>
        </div>
      </td>

      {/* Pricing */}
      <td className="py-3 px-4 whitespace-nowrap">
        <div className="font-semibold text-[#1E281C] dark:text-[#ECE9DD]">
          {course.isFree ? (
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">
              {t("adminCourses.free")}
            </span>
          ) : (
            <span>{course.price} {course.currency}</span>
          )}
        </div>
      </td>

      {/* Actions */}
      <td className="py-3 px-4 text-right" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-end gap-1.5">
          <button
            type="button"
            onClick={() => onOpenDrawer(course)}
            className="p-1.5 rounded-lg text-[#7B8573] hover:text-[#1E281C] dark:hover:text-[#ECE9DD] hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
            title={t("adminCourses.inspectDetails")}
            aria-label={t("adminCourses.inspectDetails")}
          >
            <Eye className="w-4 h-4" />
          </button>

          <CourseActionMenu
            course={course}
            position="bottom"
            onOpenDrawer={onOpenDrawer}
            onOpenModal={onOpenModal}
          />
        </div>
      </td>
    </tr>
  );
}
