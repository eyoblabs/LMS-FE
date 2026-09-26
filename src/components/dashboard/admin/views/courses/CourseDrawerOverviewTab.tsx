"use client";

import React from "react";
import Image from "next/image";
import { BookOpen } from "lucide-react";
import { AdminCourse } from "@/types/admin/courses";
import { useI18n, formatNumber } from "@/i18n";

interface CourseDrawerOverviewTabProps {
  course: AdminCourse;
}

export function CourseDrawerOverviewTab({ course }: CourseDrawerOverviewTabProps) {
  const { t, language } = useI18n();
  const teacherName = course.teacherName || t("adminCourses.unassigned");

  const initials = teacherName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="space-y-4 font-manrope text-xs">
      {/* Thumbnail Banner */}
      <div className="relative w-full h-40 rounded-2xl overflow-hidden bg-[#E8E6DC] dark:bg-[#2A3624] border border-[#E0DED4] dark:border-[#2D3A27] flex items-center justify-center">
        {course.thumbnail ? (
          <Image src={course.thumbnail} alt={course.title} fill sizes="600px" className="object-cover" />
        ) : (
          <div className="flex flex-col items-center text-[#8C6218] dark:text-[#F3CA7E] opacity-70">
            <BookOpen className="w-9 h-9 mb-1" />
            <span className="text-xs font-bold uppercase tracking-wider">{course.category}</span>
          </div>
        )}
      </div>

      {/* Description */}
      <div>
        <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694] mb-1">
          {t("adminCourses.description")}
        </h4>
        <p className="text-xs text-[#1E281C] dark:text-[#ECE9DD] leading-relaxed bg-[#F8F7F0]/60 dark:bg-[#141B12]/60 p-3 rounded-xl border border-[#EBE8DC] dark:border-[#2C3826]">
          {course.description || t("adminCourses.noOfficialDescription")}
        </p>
      </div>

      {/* Assigned Instructor */}
      <div>
        <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694] mb-1">
          {t("adminCourses.assignedInstructor")}
        </h4>
        <div className="p-3 rounded-xl bg-[#F8F7F0] dark:bg-[#131911] border border-[#E0DED4] dark:border-[#2D3A27] flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#E8E6DC] dark:bg-[#2A3624] text-[#8C6218] dark:text-[#F3CA7E] font-bold text-xs flex items-center justify-center shrink-0 border border-[#E0DED4] dark:border-[#2D3A27]">
            {course.teacherAvatar ? (
              <img src={course.teacherAvatar} alt={course.teacherName || t("adminCourses.teacherAlt")} className="w-full h-full rounded-full object-cover" />
            ) : (
              initials
            )}
          </div>
          <div className="min-w-0">
            <div className="font-bold text-xs text-[#1E281C] dark:text-[#ECE9DD]">{teacherName}</div>
            <div className="text-[11px] text-[#7B8573] dark:text-[#9DA694]">
              {course.teacherEmail || t("adminCourses.noEmailAvailable")}
            </div>
          </div>
        </div>
      </div>

      {/* Course Stats */}
      <div className="grid grid-cols-2 gap-2.5">
        <div className="p-3 rounded-xl bg-[#F8F7F0] dark:bg-[#131911] border border-[#E0DED4] dark:border-[#2D3A27]">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694] block">
            {t("adminCourses.enrolledLearners")}
          </span>
          <span className="font-bold text-sm text-[#1E281C] dark:text-[#ECE9DD] block mt-0.5">
            {t("adminCourses.learnersCount", { n: formatNumber(course.students, language) })}
          </span>
        </div>
        <div className="p-3 rounded-xl bg-[#F8F7F0] dark:bg-[#131911] border border-[#E0DED4] dark:border-[#2D3A27]">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694] block">
            {t("adminCourses.price")}
          </span>
          <span className="font-bold text-sm text-[#1E281C] dark:text-[#ECE9DD] block mt-0.5">
            {course.isFree
              ? t("adminCourses.freeCourse")
              : `${course.price} ${course.currency}`}
          </span>
        </div>
      </div>
    </div>
  );
}
