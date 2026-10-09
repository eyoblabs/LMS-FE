"use client";

import React from "react";
import Image from "next/image";
import { AdminCourse } from "@/types/admin/courses";
import { CourseTableRow } from "./CourseTableRow";
import { CourseTableSkeleton } from "./CourseTableSkeleton";
import { useI18n } from "@/i18n";

interface CourseTableProps {
  courses: AdminCourse[];
  isLoading?: boolean;
  onOpenDrawer: (course: AdminCourse) => void;
  onOpenModal: (
    type: "publish" | "unpublish" | "archive" | "restore" | "approve" | "assignGemgami",
    course: AdminCourse
  ) => void;
}

export function CourseTable({
  courses,
  isLoading = false,
  onOpenDrawer,
  onOpenModal,
}: CourseTableProps) {
  const { t } = useI18n();

  if (!isLoading && courses.length === 0) {
    return (
      <div className="p-10 text-center bg-white dark:bg-[#1A2217] rounded-2xl border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs font-manrope">
        <div className="w-16 h-16 mx-auto mb-2 flex items-center justify-center">
          <Image
            src="/icons/icons8-magnifying-glass-transparent.gif"
            alt={t("adminCourses.noCoursesAlt")}
            width={56}
            height={56}
            unoptimized
            className="object-contain"
          />
        </div>
        <h3 className="font-bold text-sm text-[#1E281C] dark:text-[#ECE9DD]">
          {t("adminCourses.noCoursesFound")}
        </h3>
        <p className="text-xs text-[#7B8573] dark:text-[#9DA694] mt-1">
          {t("adminCourses.noCoursesHint")}
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-[#1A2217] rounded-2xl border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs overflow-hidden font-manrope">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#EBE8DC] dark:border-[#2C3826] bg-[#F8F7F0]/60 dark:bg-[#141B12]/60 text-[11px] font-bold uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694] select-none">
              <th className="py-3 px-4">{t("adminCourses.colCourseProgram")}</th>
              <th className="py-3 px-4">{t("adminCourses.colCategoryTrack")}</th>
              <th className="py-3 px-4">{t("adminCourses.colInstructor")}</th>
              <th className="py-3 px-4">{t("adminCourses.colGovernanceStatus")}</th>
              <th className="py-3 px-4">{t("adminCourses.colCurriculumMetrics")}</th>
              <th className="py-3 px-4">{t("adminCourses.colPricing")}</th>
              <th className="py-3 px-4 text-right">{t("adminCourses.colActions")}</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <CourseTableSkeleton rows={courses.length > 0 ? courses.length : 6} />
            ) : (
              courses.map((course, index) => (
                <CourseTableRow
                  key={course.id}
                  course={course}
                  position={index >= courses.length - 2 ? "top" : "bottom"}
                  onOpenDrawer={onOpenDrawer}
                  onOpenModal={onOpenModal}
                />
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
