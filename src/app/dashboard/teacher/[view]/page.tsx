"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useTeacherUIStore } from "@/stores/teacher";
import {
  TeacherCoursesView,
  TeacherAnalyticsView,
  TeacherLiveClassesView,
  TeacherAssignmentsView,
  TeacherQuizzesView,
  TeacherNotificationsView,
  TeacherReportsView,
  TeacherStudentManagementView,
  TeacherSettingsView,
  TeacherProgressInsightsView,
  TeacherCohortsView,
  TeacherCertificatesView,
  TeacherModerationView,
  TeacherAudioFeedbackView,
  TeacherFeesView,
  TeacherMessagingView,
  TeacherForumsView,
  TeacherCoursesHubView,
  TeacherWorkHubView,
  TeacherStudentsHubView,
  TeacherCommunicationHubView,
  TeacherCourseBuilder,
} from "@/components/dashboard/teacher";
import { TeacherView } from "@/data/data";
import { CreateCourseWizardModal } from "@/components/dashboard/teacher/courses/create-wizard/CreateCourseWizardModal";

export default function TeacherSectionPage() {
  const params = useParams();
  const rawView = typeof params.view === "string" ? params.view : Array.isArray(params.view) ? params.view[0] : "";
  const router = useRouter();
  const { setModal, isSimpleMode } = useTeacherUIStore();

  const [builderOpen, setBuilderOpen] = useState(false);
  const [builderCourseId, setBuilderCourseId] = useState<string | undefined>(undefined);
  const [createWizardOpen, setCreateWizardOpen] = useState(false);

  // Map route segment to TeacherView
  const viewMap: Record<string, TeacherView> = {
    courses: "courses",
    "live-classes": "live-classes",
    assignments: "assignments",
    quizzes: "quizzes",
    "progress-insights": "progress-insights",
    cohorts: "cohorts",
    certificates: "certificates",
    fees: "fees",
    students: "students",
    analytics: "analytics",
    reports: "reports",
    notifications: "notifications",
    messages: "messages",
    forums: "forums",
    "audio-feedback": "audio-feedback",
    moderation: "moderation",
    settings: "profile",
    profile: "profile",
  };

  const currentView = viewMap[rawView] || "courses";

  const handleOpenBuilder = (courseId?: string) => {
    if (courseId) {
      router.push(`/dashboard/teacher/courses/${courseId}`);
    } else {
      setBuilderCourseId(undefined);
      setBuilderOpen(true);
    }
  };

  const handleNavigateTab = (tabView: TeacherView) => {
    const slug = tabView === "profile" ? "settings" : tabView;
    router.push(`/dashboard/teacher/${slug}`);
  };

  const isCoursesHub = currentView === "courses" || currentView === "cohorts" || currentView === "fees";
  const isWorkHub =
    currentView === "audio-feedback" ||
    currentView === "assignments" ||
    currentView === "quizzes" ||
    currentView === "certificates" ||
    currentView === "moderation";
  const isStudentsHub =
    currentView === "students" ||
    currentView === "progress-insights" ||
    currentView === "analytics" ||
    currentView === "reports";
  const isCommHub =
    currentView === "messages" || currentView === "notifications" || currentView === "forums";

  return (
    <>
      {isSimpleMode ? (
        <>
          {isCoursesHub && (
            <TeacherCoursesHubView
              activeView={currentView}
              onSelectTab={handleNavigateTab}
              onOpenModal={setModal}
              onOpenCreateWizard={() => setCreateWizardOpen(true)}
              onOpenBuilder={handleOpenBuilder}
            />
          )}
          {isWorkHub && (
            <TeacherWorkHubView
              activeView={currentView}
              onSelectTab={handleNavigateTab}
              onOpenModal={setModal}
            />
          )}
          {isStudentsHub && (
            <TeacherStudentsHubView
              activeView={currentView}
              onSelectTab={handleNavigateTab}
            />
          )}
          {isCommHub && (
            <TeacherCommunicationHubView
              activeView={currentView}
              onSelectTab={handleNavigateTab}
              onOpenModal={setModal}
            />
          )}
          {currentView === "live-classes" && <TeacherLiveClassesView onOpenModal={setModal} />}
          {currentView === "profile" && <TeacherSettingsView />}
        </>
      ) : (
        <>
          {currentView === "courses" && (
            <TeacherCoursesView
              onOpenModal={setModal}
              onOpenCreateWizard={() => setCreateWizardOpen(true)}
              onOpenBuilder={handleOpenBuilder}
            />
          )}

          {currentView === "analytics" && <TeacherAnalyticsView />}
          {currentView === "live-classes" && <TeacherLiveClassesView onOpenModal={setModal} />}
          {currentView === "assignments" && <TeacherAssignmentsView onOpenModal={setModal} />}
          {currentView === "quizzes" && <TeacherQuizzesView onOpenModal={setModal} />}
          {currentView === "notifications" && <TeacherNotificationsView onOpenModal={setModal} />}
          {currentView === "reports" && <TeacherReportsView />}
          {currentView === "students" && <TeacherStudentManagementView />}
          {currentView === "profile" && <TeacherSettingsView />}
          {currentView === "progress-insights" && <TeacherProgressInsightsView />}
          {currentView === "cohorts" && <TeacherCohortsView />}
          {currentView === "certificates" && <TeacherCertificatesView />}
          {currentView === "moderation" && <TeacherModerationView />}
          {currentView === "audio-feedback" && <TeacherAudioFeedbackView />}
          {currentView === "fees" && <TeacherFeesView />}
          {currentView === "messages" && <TeacherMessagingView />}
          {currentView === "forums" && <TeacherForumsView />}
        </>
      )}

      {/* SHARED CREATE COURSE WIZARD */}
      {createWizardOpen && (
        <CreateCourseWizardModal
          onClose={() => setCreateWizardOpen(false)}
          onSuccess={(courseId) => {
            setBuilderCourseId(courseId);
            setBuilderOpen(true);
          }}
        />
      )}

      {/* COURSE BUILDER OVERLAY FOR NEW COURSES */}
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
