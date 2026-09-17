"use client";

import React, { useEffect } from "react";
import { useRoleGuard } from "@/hooks/useRoleGuard";
import { CourseListHeader } from "@/components/dashboard/student/courses/CourseListHeader";
import { CourseFilterTabs } from "@/components/dashboard/student/courses/CourseFilterTabs";
import { StudentCourseCard } from "@/components/dashboard/student/courses/StudentCourseCard";
import { useStudentCourseViewStore } from "@/stores/student/useStudentCourseViewStore";
import BrandSplash from "@/components/ui/brand-splash";

const STUDENT_ROLES = ["student", "committee", "admission"] as const;

export default function StudentCoursesPage() {
  const { ready, allowed } = useRoleGuard(STUDENT_ROLES);
  const { courses, fetchMyCourses } = useStudentCourseViewStore();

  useEffect(() => {
    if (ready && allowed) {
      fetchMyCourses();
    }
  }, [ready, allowed, fetchMyCourses]);

  if (!ready || !allowed) {
    return <BrandSplash className="min-h-[80vh]" />;
  }

  return (
    <div className="space-y-6 pb-12">
      {/* Page Title */}
      <CourseListHeader />

      {/* Tabs */}
      <CourseFilterTabs />

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <StudentCourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
}
