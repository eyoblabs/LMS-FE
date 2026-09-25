"use client";

import React from "react";
import { AdminCourse } from "@/types/admin/courses";
import { CourseCard } from "./CourseCard";
import { CourseGridSkeleton } from "./CourseGridSkeleton";
import { BookOpen } from "lucide-react";

interface CourseGridProps {
  courses: AdminCourse[];
  isLoading?: boolean;
  onOpenDrawer: (course: AdminCourse) => void;
  onOpenModal: (
    type: "publish" | "unpublish" | "archive" | "restore" | "approve" | "assignGemgami",
    course: AdminCourse
  ) => void;
}

export function CourseGrid({
  courses,
  isLoading = false,
  onOpenDrawer,
  onOpenModal,
}: CourseGridProps) {
  if (isLoading) {
    return <CourseGridSkeleton cards={courses.length > 0 ? courses.length : 6} />;
  }

  if (courses.length === 0) {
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
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {courses.map((course) => (
        <CourseCard
          key={course.id}
          course={course}
          onOpenDrawer={onOpenDrawer}
          onOpenModal={onOpenModal}
        />
      ))}
    </div>
  );
}
