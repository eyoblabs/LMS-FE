"use client";

import React from "react";
import { BookOpen, CalendarRange, Wallet } from "lucide-react";
import { useI18n } from "@/i18n";
import { TeacherModal, TeacherView } from "@/data/data";
import { PortalHubTabs, type PortalHubTab } from "@/components/shared/PortalHubTabs";
import { PortalQuickGuide } from "@/components/shared/PortalQuickGuide";
import { TeacherCoursesView } from "./TeacherCoursesView";
import { TeacherCohortsView } from "./TeacherCohortsView";
import { TeacherFeesView } from "./TeacherFeesView";

interface TeacherCoursesHubViewProps {
  activeView: TeacherView;
  onSelectTab: (tabView: TeacherView) => void;
  onOpenModal?: (modal: TeacherModal) => void;
  onOpenBuilder: (courseId?: string) => void;
  onOpenCreateWizard: () => void;
}

const COURSES_TABS = new Set<TeacherView>(["courses", "cohorts", "fees"]);

/**
 * Consolidated Teacher Hub for Courses, Class Groups (Cohorts), and Course Fees.
 */
export function TeacherCoursesHubView({
  activeView,
  onSelectTab,
  onOpenModal,
  onOpenBuilder,
  onOpenCreateWizard,
}: TeacherCoursesHubViewProps) {
  const { t } = useI18n();
  const activeTab: TeacherView = COURSES_TABS.has(activeView) ? activeView : "courses";

  const tabs: PortalHubTab[] = [
    { id: "courses", label: t("simpleTeacherNav.tabCourses"), icon: BookOpen },
    { id: "cohorts", label: t("simpleTeacherNav.tabCohorts"), icon: CalendarRange },
    { id: "fees", label: t("simpleTeacherNav.tabFees"), icon: Wallet },
  ];

  return (
    <div>
      <div className="px-4 sm:px-6 pt-4 sm:pt-6 space-y-4">
        <PortalHubTabs
          title={t("simpleTeacherNav.coursesHubTitle")}
          subtitle={t("simpleTeacherNav.coursesHubSubtitle")}
          tabs={tabs}
          activeTab={activeTab}
          onSelectTab={(tabId) => onSelectTab(tabId as TeacherView)}
        />
        <PortalQuickGuide
          guideId="teacher-courses"
          title={t("quickGuides.teacherCoursesTitle")}
          body={t("quickGuides.teacherCoursesBody")}
        />
      </div>

      {activeTab === "courses" && (
        <TeacherCoursesView
          onOpenModal={onOpenModal}
          onOpenBuilder={onOpenBuilder}
          onOpenCreateWizard={onOpenCreateWizard}
        />
      )}
      {activeTab === "cohorts" && <TeacherCohortsView onOpenModal={onOpenModal} />}
      {activeTab === "fees" && <TeacherFeesView onOpenModal={onOpenModal} />}
    </div>
  );
}
