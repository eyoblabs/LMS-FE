"use client";

import React from "react";
import { AdminSection } from "@/types/admin";
import { useAdminUIStore } from "@/stores/admin/useAdminUIStore";
import { AdminDashboardOverview } from "./views/dashboard/AdminDashboardOverview";
import { AdminDataTable } from "./views/tables/AdminDataTable";
import { AdminStudentManagementView } from "./views/users/AdminStudentManagementView";
import { AdminPeopleHubView } from "./views/users/AdminPeopleHubView";
import { AdminTeacherManagementView } from "./views/teachers/AdminTeacherManagementView";
import { AdminGemgamiManagementView } from "./views/gemgami/AdminGemgamiManagementView";
import { AdminAdminsManagementView } from "./views/admins/AdminAdminsManagementView";
import { AdminProgramsManagementView } from "./views/academics/programs/AdminProgramsManagementView";
import { AdminCurriculumManagementView } from "./views/academics/curriculum/AdminCurriculumManagementView";
import { AdminCategoriesManagementView } from "./views/academics/categories/AdminCategoriesManagementView";
import { AdminCourseTypesManagementView } from "./views/academics/course-types/AdminCourseTypesManagementView";
import { AdminAcademicCalendarView } from "./views/academics/calendar/AdminAcademicCalendarView";
import { AdminCoursesManagementView } from "./views/courses/AdminCoursesManagementView";
import { AdminSchoolCoursesHubView } from "./views/courses/AdminSchoolCoursesHubView";
import { AdminPaymentsManagementView } from "./views/payments/AdminPaymentsManagementView";
import { AdminReportsView } from "./views/reports/AdminReportsView";
import { AdminNotificationsManagementView } from "./views/notifications/AdminNotificationsManagementView";
import { AdminSettingsView } from "./settings/AdminSettingsView";
import { AdminAuditLogsView } from "./views/audit-logs/AdminAuditLogsView";
import { AdminProfileView } from "./views/profile/AdminProfileView";

interface AdminSectionRouterProps {
  currentSection: AdminSection;
  currentSubItem: string;
}

export function AdminSectionRouter({ currentSection, currentSubItem }: AdminSectionRouterProps) {
  const isSimpleMode = useAdminUIStore((s) => s.isSimpleMode);

  if (currentSection === "dashboard") return <AdminDashboardOverview />;
  if (currentSection === "profile") return <AdminProfileView />;
  if (currentSection === "users") {
    if (isSimpleMode) return <AdminPeopleHubView />;
    if (currentSubItem === "teachers") return <AdminTeacherManagementView />;
    if (currentSubItem === "gemgami") return <AdminGemgamiManagementView />;
    if (currentSubItem === "admins") return <AdminAdminsManagementView />;
    return <AdminStudentManagementView />;
  }
  if (currentSection === "academics") {
    if (isSimpleMode) return <AdminSchoolCoursesHubView />;
    if (currentSubItem === "curriculum") return <AdminCurriculumManagementView />;
    if (currentSubItem === "categories") return <AdminCategoriesManagementView />;
    if (currentSubItem === "course-types") return <AdminCourseTypesManagementView />;
    if (currentSubItem === "calendar") return <AdminAcademicCalendarView />;
    return <AdminProgramsManagementView />;
  }
  if (currentSection === "courses") {
    if (isSimpleMode) return <AdminSchoolCoursesHubView />;
    return <AdminCoursesManagementView subItem={currentSubItem || "monitor"} />;
  }
  if (currentSection === "payments") {
    return <AdminPaymentsManagementView />;
  }
  if (currentSection === "reports") {
    return <AdminReportsView />;
  }
  if (currentSection === "notifications") {
    return <AdminNotificationsManagementView />;
  }
  if (currentSection === "settings") {
    return <AdminSettingsView />;
  }
  if (currentSection === "audit-logs") {
    return <AdminAuditLogsView subItem={currentSubItem} />;
  }

  const title = currentSubItem || currentSection;
  return (
    <AdminDataTable
      title={title}
      subtitle={`Manage and govern your platform's ${title.toLowerCase()}.`}
      records={[]}
    />
  );
}
