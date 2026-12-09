"use client";

import React from "react";
import { Users, LineChart, FileSpreadsheet, BarChart3 } from "lucide-react";
import { useI18n } from "@/i18n";
import { TeacherView } from "@/data/data";
import { PortalHubTabs, type PortalHubTab } from "@/components/shared/PortalHubTabs";
import { PortalQuickGuide } from "@/components/shared/PortalQuickGuide";
import { TeacherStudentManagementView } from "./TeacherStudentManagementView";
import { TeacherProgressInsightsView } from "./TeacherProgressInsightsView";
import { TeacherReportsView } from "./TeacherReportsView";
import { TeacherAnalyticsView } from "./TeacherAnalyticsView";

interface TeacherStudentsHubViewProps {
  activeView: TeacherView;
  onSelectTab: (tabView: TeacherView) => void;
}

const STUDENTS_TABS = new Set<TeacherView>([
  "students",
  "progress-insights",
  "reports",
  "analytics",
]);

/**
 * Consolidated Teacher Hub for Student Roster, Learning Progress, Summary Reports, and Analytics.
 */
export function TeacherStudentsHubView({
  activeView,
  onSelectTab,
}: TeacherStudentsHubViewProps) {
  const { t } = useI18n();
  const activeTab: TeacherView = STUDENTS_TABS.has(activeView) ? activeView : "students";

  const tabs: PortalHubTab[] = [
    { id: "students", label: t("simpleTeacherNav.tabStudentsList"), icon: Users },
    { id: "progress-insights", label: t("simpleTeacherNav.tabStudentProgress"), icon: LineChart },
    { id: "reports", label: t("simpleTeacherNav.tabReports"), icon: FileSpreadsheet },
  ];

  if (activeTab === "analytics") {
    tabs.push({ id: "analytics", label: t("nav.analytics"), icon: BarChart3 });
  }

  return (
    <div>
      <div className="px-4 sm:px-6 pt-4 sm:pt-6 space-y-4">
        <PortalHubTabs
          title={t("simpleTeacherNav.studentsHubTitle")}
          subtitle={t("simpleTeacherNav.studentsHubSubtitle")}
          tabs={tabs}
          activeTab={activeTab}
          onSelectTab={(tabId) => onSelectTab(tabId as TeacherView)}
        />
        <PortalQuickGuide
          guideId="teacher-students"
          title={t("quickGuides.teacherStudentsTitle")}
          body={t("quickGuides.teacherStudentsBody")}
        />
      </div>

      {activeTab === "students" && <TeacherStudentManagementView />}
      {activeTab === "progress-insights" && <TeacherProgressInsightsView />}
      {activeTab === "reports" && <TeacherReportsView />}
      {activeTab === "analytics" && <TeacherAnalyticsView />}
    </div>
  );
}
