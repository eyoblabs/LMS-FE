"use client";

import React, { useEffect } from "react";
import { useParams } from "next/navigation";
import { useRoleGuard } from "@/hooks/useRoleGuard";
import { ClassroomVideoPlayer } from "@/components/dashboard/student/classroom/ClassroomVideoPlayer";
import { CourseContentSidebar } from "@/components/dashboard/student/classroom/CourseContentSidebar";
import { LessonMetaInfo } from "@/components/dashboard/student/classroom/LessonMetaInfo";
import { LessonObjectivesAndResources } from "@/components/dashboard/student/classroom/LessonObjectivesAndResources";
import { NextActivityBanner } from "@/components/dashboard/student/classroom/NextActivityBanner";
import { useStudentCourseViewStore } from "@/stores/student/useStudentCourseViewStore";
import BrandSplash from "@/components/ui/brand-splash";

const STUDENT_ROLES = ["student", "committee", "admission"] as const;

export default function StudentClassroomPage() {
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
      {/* Top Main Section: 16:9 Video Canvas + Course Content Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8">
          <ClassroomVideoPlayer />
        </div>
        <div className="lg:col-span-4">
          <CourseContentSidebar
            courseTitle={courseDetail.title}
            progressPercent={courseDetail.progressPercent}
            modules={courseDetail.modules}
          />
        </div>
      </div>

      {/* Lesson Title & Save / Mark Complete Actions */}
      <LessonMetaInfo
        moduleTitle={`${courseDetail.title.toUpperCase()} · ${courseDetail.currentModuleTitle.toUpperCase()}`}
        lessonTitle={courseDetail.currentLessonTitle}
        description={courseDetail.description}
      />

      {/* 2-Column Section: Learning Objectives & Resources */}
      <LessonObjectivesAndResources />

      {/* Next Activity Banner */}
      <NextActivityBanner
        title={courseDetail.nextActivity.title}
        questionsCount={courseDetail.nextActivity.questionsCount}
        passingScore={courseDetail.nextActivity.passingScore}
        attempts={courseDetail.nextActivity.attempts}
      />
    </div>
  );
}
