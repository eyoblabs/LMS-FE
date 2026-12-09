"use client";

import React from "react";
import { BookOpen, Layers, Tags, Calendar, ListTree, Sliders } from "lucide-react";
import { useAdminUIStore } from "@/stores/admin/useAdminUIStore";
import { useI18n } from "@/i18n";
import { PortalHubTabs, type PortalHubTab } from "@/components/shared/PortalHubTabs";
import { PortalQuickGuide } from "@/components/shared/PortalQuickGuide";
import { AdminCoursesManagementView } from "./AdminCoursesManagementView";
import { AdminProgramsManagementView } from "../academics/programs/AdminProgramsManagementView";
import { AdminCategoriesManagementView } from "../academics/categories/AdminCategoriesManagementView";
import { AdminAcademicCalendarView } from "../academics/calendar/AdminAcademicCalendarView";
import { AdminCurriculumManagementView } from "../academics/curriculum/AdminCurriculumManagementView";
import { AdminCourseTypesManagementView } from "../academics/course-types/AdminCourseTypesManagementView";

export function AdminSchoolCoursesHubView() {
  const { t } = useI18n();
  const { currentSection, currentSubItem, setSection } = useAdminUIStore();

  const resolveActiveTab = () => {
    if (currentSection === "academics") {
      if (currentSubItem === "categories") return "categories";
      if (currentSubItem === "calendar") return "calendar";
      if (currentSubItem === "curriculum") return "curriculum";
      if (currentSubItem === "course-types") return "course-types";
      return "programs";
    }
    return "courses";
  };

  const activeTab = resolveActiveTab();

  const tabs: PortalHubTab[] = [
    { id: "courses", label: t("simpleAdminNav.tabCourses"), icon: BookOpen },
    { id: "programs", label: t("simpleAdminNav.tabPrograms"), icon: Layers },
    { id: "categories", label: t("simpleAdminNav.tabCategories"), icon: Tags },
    { id: "calendar", label: t("simpleAdminNav.tabCalendar"), icon: Calendar },
  ];

  if (activeTab === "curriculum") {
    tabs.push({ id: "curriculum", label: t("simpleAdminNav.tabCurriculum"), icon: ListTree });
  }
  if (activeTab === "course-types") {
    tabs.push({ id: "course-types", label: t("simpleAdminNav.tabCourseTypes"), icon: Sliders });
  }

  const handleSelectTab = (tabId: string) => {
    if (tabId === "courses") {
      setSection("courses", "monitor");
      window.history.pushState(null, "", "/dashboard/admin/courses");
      return;
    }
    setSection("academics", tabId);
    const href =
      tabId === "programs"
        ? "/dashboard/admin/academics/programs"
        : `/dashboard/admin/academics/${tabId}`;
    window.history.pushState(null, "", href);
  };

  return (
    <div className="space-y-6">
      <PortalHubTabs
        title={t("simpleAdminNav.coursesAndPrograms")}
        subtitle={t("simpleAdminNav.coursesSubtitle")}
        tabs={tabs}
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
      />

      <PortalQuickGuide
        guideId="admin-courses"
        title={t("quickGuides.adminCoursesTitle")}
        body={t("quickGuides.adminCoursesBody")}
      />

      {activeTab === "courses" && (
        <AdminCoursesManagementView subItem={currentSubItem || "monitor"} />
      )}
      {activeTab === "programs" && <AdminProgramsManagementView />}
      {activeTab === "categories" && <AdminCategoriesManagementView />}
      {activeTab === "calendar" && <AdminAcademicCalendarView />}
      {activeTab === "curriculum" && <AdminCurriculumManagementView />}
      {activeTab === "course-types" && <AdminCourseTypesManagementView />}
    </div>
  );
}
