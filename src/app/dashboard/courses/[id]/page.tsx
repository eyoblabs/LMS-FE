"use client";

import React, { useEffect } from "react";
import { useParams } from "next/navigation";
import { useRoleGuard } from "@/hooks/useRoleGuard";
import { CourseDetailHero } from "@/components/dashboard/student/course-detail/CourseDetailHero";
import { CourseDetailTabs } from "@/components/dashboard/student/course-detail/CourseDetailTabs";
import { LearningObjectivesCard } from "@/components/dashboard/student/course-detail/LearningObjectivesCard";
import { CourseRequirementsCard } from "@/components/dashboard/student/course-detail/CourseRequirementsCard";
import { useStudentCourseViewStore } from "@/stores/student/useStudentCourseViewStore";
import BrandSplash from "@/components/ui/brand-splash";

const STUDENT_ROLES = ["student", "committee", "admission"] as const;

export default function StudentCourseDetailPage() {
  const { ready, allowed } = useRoleGuard(STUDENT_ROLES);
  const params = useParams();
  const courseId = (params?.id as string) || "geez-1";
  const { courseDetail, fetchCourseDetail } = useStudentCourseViewStore();

  useEffect(() => {
    if (ready && allowed) {
      fetchCourseDetail(courseId);
    }
  }, [ready, allowed, courseId, fetchCourseDetail]);

  if (!ready || !allowed) {
    return <BrandSplash className="min-h-[80vh]" />;
  }

  return (
    <div className="space-y-6 pb-12">
      {/* 1. Hero Summary Card */}
      <CourseDetailHero detail={courseDetail} />

      {/* 2. Content Tabs */}
      <CourseDetailTabs />

      {/* 3. Overview Split Columns: Learning Objectives & Requirements */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <LearningObjectivesCard objectives={courseDetail.learningObjectives} />
        <CourseRequirementsCard req={courseDetail.requirements} />
      </div>
    </div>
  );
}
