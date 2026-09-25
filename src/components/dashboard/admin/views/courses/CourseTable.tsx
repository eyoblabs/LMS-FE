"use client";

import React from "react";
import { AdminCourse } from "@/types/admin/courses";
import { CourseTableRow } from "./CourseTableRow";
import { CourseTableSkeleton } from "./CourseTableSkeleton";
import { BookOpen } from "lucide-react";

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
  if (!isLoading && courses.length === 0) {
    return (
      <div className="p-12 text-center bg-white dark:bg-[#1A2217] rounded-2xl border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs font-manrope">
        <BookOpen className="w-10 h-10 mx-auto text-[#7A8272] opacity-40 mb-2" />
        <h3 className="font-bold text-sm text-[#1E281C] dark:text-[#ECE9DD]">No courses found</h3>
        <p className="text-xs text-[#7B8573] dark:text-[#9DA694] mt-1">
          Try adjusting your search terms or filter criteria.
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
              <th className="py-3 px-4">Course & Program</th>
              <th className="py-3 px-4">Category & Track</th>
              <th className="py-3 px-4">Instructor</th>
              <th className="py-3 px-4">Governance Status</th>
              <th className="py-3 px-4">Curriculum Metrics</th>
              <th className="py-3 px-4">Pricing</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <CourseTableSkeleton rows={courses.length > 0 ? courses.length : 6} />
            ) : (
              courses.map((course) => (
                <CourseTableRow
                  key={course.id}
                  course={course}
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
