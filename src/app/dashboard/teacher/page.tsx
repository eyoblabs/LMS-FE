"use client";

import { useRouter } from "next/navigation";
import { TeacherDashboardOverview } from "@/components/dashboard/teacher/TeacherDashboardOverview";
import { useTeacherUIStore } from "@/stores/teacher";
import { TeacherView } from "@/data/data";

export default function TeacherOverviewPage() {
  const router = useRouter();
  const { setModal } = useTeacherUIStore();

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
    <TeacherDashboardOverview
      onSelectView={handleSelectView}
      onOpenModal={setModal}
    />
  );
}

