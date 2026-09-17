"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useRoleGuard } from "@/hooks/useRoleGuard";
import { CourseDetailHero } from "@/components/dashboard/student/course-detail/CourseDetailHero";
import { CourseDetailTabs, CourseTab } from "@/components/dashboard/student/course-detail/CourseDetailTabs";
import { OverviewPanel } from "@/components/dashboard/student/course-detail/OverviewPanel";
import { ContentPanel } from "@/components/dashboard/student/course-detail/ContentPanel";
import { AssignmentsPanel } from "@/components/dashboard/student/course-detail/AssignmentsPanel";
import { AssessmentsPanel } from "@/components/dashboard/student/course-detail/AssessmentsPanel";
import { DiscussionPanel } from "@/components/dashboard/student/course-detail/DiscussionPanel";
import { ResourcesPanel } from "@/components/dashboard/student/course-detail/ResourcesPanel";
import {
  useStudentCourseViewStore,
  useCourseTabDataStore,
} from "@/stores/student/useStudentCourseViewStore";
import BrandSplash from "@/components/ui/brand-splash";

const STUDENT_ROLES = ["student", "committee", "admission"] as const;

export default function StudentCourseDetailPage() {
  const { ready, allowed } = useRoleGuard(STUDENT_ROLES);
  const params = useParams();
  const courseId = (params?.id as string) || "";
  const [activeTab, setActiveTab] = useState<CourseTab>("Overview");

  const { courseDetail, fetchCourseDetail } = useStudentCourseViewStore();
  const {
    backendCourse,
    fetchCourseDetail: fetchBackendCourse,
    fetchAssignments,
    fetchQuizzes,
    fetchThreads,
  } = useCourseTabDataStore();

  useEffect(() => {
    if (ready && allowed && courseId) {
      fetchCourseDetail(courseId);
      fetchBackendCourse(courseId);
    }
  }, [ready, allowed, courseId, fetchCourseDetail, fetchBackendCourse]);

  useEffect(() => {
    if (!courseId) return;

    if (activeTab === "Assignments") {
      fetchAssignments(courseId);
    } else if (activeTab === "Assessments") {
      fetchQuizzes(courseId);
    } else if (activeTab === "Discussion") {
      fetchThreads(courseId);
    }
  }, [activeTab, courseId, fetchAssignments, fetchQuizzes, fetchThreads]);

  if (!ready || !allowed) {
    return <BrandSplash className="min-h-[80vh]" />;
  }

  const lessons = backendCourse?.lessons ?? [];
  const prerequisites = backendCourse?.prerequisites ?? [];

  return (
    <div className="space-y-6 pb-12">
      {/* 1. Hero Summary Card */}
      <CourseDetailHero detail={courseDetail} />

      {/* 2. Content Tabs */}
      <CourseDetailTabs activeTab={activeTab} onTabChange={setActiveTab} />

      {/* 3. Tab Panel */}
      {activeTab === "Overview" && (
        <OverviewPanel
          description={backendCourse?.description ?? courseDetail.description}
          teacherName={backendCourse?.teacherName ?? courseDetail.instructor}
          courseType={backendCourse?.courseType ?? ""}
          isFree={backendCourse?.isFree ?? true}
          lessonsCount={backendCourse?.lessonsCount ?? courseDetail.requirements.totalLessons}
          students={backendCourse?.students ?? 0}
          prerequisites={prerequisites}
        />
      )}

      {activeTab === "Content" && (
        <ContentPanel lessons={lessons} courseId={courseId} />
      )}

      {activeTab === "Assignments" && <AssignmentsPanel />}

      {activeTab === "Assessments" && <AssessmentsPanel />}

      {activeTab === "Discussion" && (
        <DiscussionPanel courseId={courseId} />
      )}

      {activeTab === "Resources" && (
        <ResourcesPanel lessons={lessons} />
      )}
    </div>
  );
}
