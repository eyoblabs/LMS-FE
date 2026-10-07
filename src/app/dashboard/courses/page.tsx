"use client";

import React, { useEffect, useMemo } from "react";
import { useRoleGuard } from "@/hooks/useRoleGuard";
import { CourseListHeader } from "@/components/dashboard/student/courses/CourseListHeader";
import { CourseFilterTabs } from "@/components/dashboard/student/courses/CourseFilterTabs";
import { StudentCourseCard } from "@/components/dashboard/student/courses/StudentCourseCard";
import { CourseCardGridSkeleton } from "@/components/dashboard/student/courses/CourseCardGridSkeleton";
import { CourseEmptyState } from "@/components/dashboard/student/courses/CourseEmptyState";
import { useStudentCourseViewStore } from "@/stores/student/useStudentCourseViewStore";
import { courseFilterCounts, filterStudentCourses } from "@/lib/student-course-filters";
import { useI18n } from "@/i18n";
import { CoursesPageSkeleton } from "@/components/dashboard/student/courses/CoursesPageSkeleton";

const STUDENT_ROLES = ["student", "committee", "admission"] as const;

export default function StudentCoursesPage() {
  const { ready, allowed } = useRoleGuard(STUDENT_ROLES);
  const {
    courses,
    selectedFilter,
    isLoading,
    hasLoaded,
    error,
    fetchMyCourses,
    setSelectedFilter,
  } = useStudentCourseViewStore();
  const { t } = useI18n();

  useEffect(() => {
    if (ready && allowed) {
      fetchMyCourses();
    }
  }, [ready, allowed, fetchMyCourses]);

  const counts = useMemo(() => courseFilterCounts(courses), [courses]);
  const visibleCourses = useMemo(
    () => filterStudentCourses(courses, selectedFilter),
    [courses, selectedFilter],
  );

  if (!ready || !allowed) {
    return <CoursesPageSkeleton />;
  }

  return (
    <div className="space-y-6 pb-12">
      <CourseListHeader count={counts.all} />

      <CourseFilterTabs active={selectedFilter} counts={counts} onChange={setSelectedFilter} />

      <section
        id="course-results"
        role="tabpanel"
        aria-labelledby={`course-filter-${selectedFilter}`}
        className="min-h-[240px]"
      >
        {isLoading || !hasLoaded ? (
          <CourseCardGridSkeleton count={3} />
        ) : error ? (
          <div className="py-16 flex flex-col items-center text-center px-6 border border-dashed border-[#D8D8CC] dark:border-[#2C3425] rounded-2xl bg-white/60 dark:bg-[#1A2016]/40">
            <h3 className="text-base font-semibold text-[#38452E] dark:text-[#DCE3CD]">
              {t("studentCourses.loadError")}
            </h3>
            <p className="mt-1 text-xs text-[#77796E] dark:text-[#9DA495] max-w-sm leading-relaxed">
              {t("studentCourses.loadErrorHint")}
            </p>
            <button
              type="button"
              onClick={() => fetchMyCourses()}
              className="mt-5 px-4 py-2.5 bg-[#283922] text-white hover:bg-[#344A2C] text-xs font-semibold rounded-xl transition-colors cursor-pointer"
            >
              {t("studentCourses.retry")}
            </button>
          </div>
        ) : visibleCourses.length === 0 ? (
          <CourseEmptyState filter={selectedFilter} />
        ) : (
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            aria-live="polite"
          >
            {visibleCourses.map((course) => (
              <StudentCourseCard key={course.id} course={course} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}