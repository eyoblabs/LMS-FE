"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { TeacherDashboardOverview } from "@/components/dashboard/teacher/TeacherDashboardOverview";
import { TeacherCourseBuilder } from "@/components/dashboard/teacher";
import { CreateCourseWizardModal } from "@/components/dashboard/teacher/courses/create-wizard/CreateCourseWizardModal";
import { useTeacherUIStore, useTeacherCoursesStore } from "@/stores/teacher";
import { TeacherView } from "@/data/data";

export default function TeacherOverviewPage() {
  const router = useRouter();
  const { setModal } = useTeacherUIStore();

  const [createWizardOpen, setCreateWizardOpen] = useState(false);
  const [builderOpen, setBuilderOpen] = useState(false);
  const [builderCourseId, setBuilderCourseId] = useState<string | undefined>(undefined);

  const handleSelectView = (view: TeacherView) => {
    const viewRouteMap: Record<TeacherView, string> = {
      dashboard: "/dashboard/teacher",
      courses: "/dashboard/teacher/courses",
      "live-classes": "/dashboard/teacher/live-classes",
      assignments: "/dashboard/teacher/assignments",
      quizzes: "/dashboard/teacher/quizzes",
      "progress-insights": "/dashboard/teacher/progress-insights",
      cohorts: "/dashboard/teacher/cohorts",
      certificates: "/dashboard/teacher/certificates",
      fees: "/dashboard/teacher/fees",
      students: "/dashboard/teacher/students",
      analytics: "/dashboard/teacher/analytics",
      reports: "/dashboard/teacher/reports",
      notifications: "/dashboard/teacher/notifications",
      messages: "/dashboard/teacher/messages",
      forums: "/dashboard/teacher/forums",
      "audio-feedback": "/dashboard/teacher/audio-feedback",
      moderation: "/dashboard/teacher/moderation",
      profile: "/dashboard/teacher/settings",
    };
    router.push(viewRouteMap[view] || "/dashboard/teacher");
  };

  return (
    <>
      <TeacherDashboardOverview
        onSelectView={handleSelectView}
        onOpenModal={setModal}
        onOpenCreateWizard={() => setCreateWizardOpen(true)}
      />

      {createWizardOpen && (
        <CreateCourseWizardModal
          onClose={() => setCreateWizardOpen(false)}
          onSuccess={(courseId) => {
            useTeacherCoursesStore.getState().fetchCourses();
            setBuilderCourseId(courseId);
            setBuilderOpen(true);
          }}
        />
      )}

      {builderOpen && (
        <TeacherCourseBuilder
          key={builderCourseId || "new"}
          courseId={builderCourseId}
          onClose={() => {
            setBuilderOpen(false);
            setBuilderCourseId(undefined);
          }}
        />
      )}
    </>
  );
}

