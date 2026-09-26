"use client";

import React from "react";
import Image from "next/image";
import { Eye, BookOpen, Users } from "lucide-react";
import { AdminCourse } from "@/types/admin/courses";
import { CourseStatusBadge } from "./CourseStatusBadge";
import { CourseCategoryBadge } from "./CourseCategoryBadge";
import { CourseActionMenu } from "./CourseActionMenu";
import { useI18n, formatNumber } from "@/i18n";

interface CourseCardProps {
  course: AdminCourse;
  onOpenDrawer: (course: AdminCourse) => void;
  onOpenModal: (
    type: "publish" | "unpublish" | "archive" | "restore" | "approve" | "assignGemgami",
    course: AdminCourse
  ) => void;
}

export function CourseCard({ course, onOpenDrawer, onOpenModal }: CourseCardProps) {
  const { t, language } = useI18n();
  const teacherName = course.teacherName || t("adminCourses.unassigned");

  const initials = teacherName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      onClick={() => onOpenDrawer(course)}
      className="group relative bg-white dark:bg-[#1A2217] rounded-2xl border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden cursor-pointer font-manrope"
    >
      {/* Thumbnail Banner */}
      <div className="relative w-full h-36 bg-[#E8E6DC] dark:bg-[#2A3624] overflow-hidden border-b border-[#E0DED4] dark:border-[#2D3A27]">
        {course.thumbnail ? (
          <Image
            src={course.thumbnail}
            alt={course.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-[#8C6218] dark:text-[#F3CA7E] bg-linear-to-br from-[#F5F2EA] to-[#E5DFC9] dark:from-[#221D15] dark:to-[#17140E]">
            <BookOpen className="w-8 h-8 opacity-60 mb-1" />
            <span className="text-[10px] font-bold uppercase tracking-wider opacity-70">
              {course.category}
            </span>
          </div>
        )}

        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 flex-wrap">
          <CourseStatusBadge status={course.status} />
        </div>

        <div className="absolute top-2.5 right-2.5">
          <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-black/60 backdrop-blur-md text-white border border-white/20">
            {course.isFree ? t("adminCourses.free") : `${course.price} ${course.currency}`}
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <CourseCategoryBadge category={course.category} />
            <span className="text-[10px] text-[#7B8573] dark:text-[#9DA694] font-medium">
              {t(
                course.courseType === "long_term"
                  ? "adminCourses.typeLongTerm"
                  : "adminCourses.typeShortTerm"
              )}
            </span>
          </div>

          <h3 className="font-bold text-sm text-[#1E281C] dark:text-[#ECE9DD] line-clamp-1 group-hover:text-[#8C6218] dark:group-hover:text-[#F3CA7E] transition-colors">
            {course.title}
          </h3>
          {course.titleAmharic && (
            <p className="text-xs text-[#7B8573] dark:text-[#9DA694] line-clamp-1 mt-0.5">
              {course.titleAmharic}
            </p>
          )}

          <p className="text-xs text-[#7B8573] dark:text-[#9DA694] line-clamp-2 mt-1.5">
            {course.description || t("adminCourses.noDescription")}
          </p>
        </div>

        {/* Instructor & Metadata */}
        <div className="pt-2 border-t border-[#EBE8DC]/80 dark:border-[#2C3826]/80 space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-[#E8E6DC] dark:bg-[#2A3624] text-[#8C6218] dark:text-[#F3CA7E] font-bold text-[9px] flex items-center justify-center shrink-0 border border-[#E0DED4] dark:border-[#2D3A27]">
              {course.teacherAvatar ? (
                <img
                  src={course.teacherAvatar}
                  alt={course.teacherName || t("adminCourses.teacherAlt")}
                  className="w-full h-full rounded-full object-cover"
                />
              ) : (
                initials
              )}
            </div>
            <div className="min-w-0">
              <span className="text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] truncate block">
                {teacherName}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-[#7B8573] dark:text-[#9DA694]">
            <div className="flex items-center gap-1">
              <Users className="w-3.5 h-3.5" />
              <span>{t("adminCourses.learnersCount", { n: formatNumber(course.students, language) })}</span>
            </div>
            <div className="flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5" />
              <span>{t("adminCourses.lessonsCount", { n: formatNumber(course.lessonsCount, language) })}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Card Footer Actions */}
      <div
        className="px-4 py-2.5 bg-[#F8F7F0]/60 dark:bg-[#141B12]/60 border-t border-[#EBE8DC] dark:border-[#2C3826] flex items-center justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => onOpenDrawer(course)}
          className="text-xs font-semibold text-[#8C6218] dark:text-[#F3CA7E] hover:underline flex items-center gap-1 cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" />
          {t("adminCourses.details")}
        </button>

        <CourseActionMenu
          course={course}
          position="top"
          onOpenDrawer={onOpenDrawer}
          onOpenModal={onOpenModal}
        />
      </div>
    </div>
  );
}
