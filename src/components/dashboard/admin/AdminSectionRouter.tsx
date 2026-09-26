"use client";

import React from "react";
import { AdminSection } from "@/types/admin";
import { AdminDashboardOverview } from "./views/dashboard/AdminDashboardOverview";
import { AdminDataTable } from "./views/tables/AdminDataTable";
import { AdminStudentManagementView } from "./views/users/AdminStudentManagementView";
import { AdminTeacherManagementView } from "./views/teachers/AdminTeacherManagementView";
import { AdminGemgamiManagementView } from "./views/gemgami/AdminGemgamiManagementView";
import { AdminAdminsManagementView } from "./views/admins/AdminAdminsManagementView";
import { AdminPermissionsManagementView } from "./views/roles/permissions/AdminPermissionsManagementView";
import { AdminRbacView } from "./views/roles/rbac/AdminRbacView";
import { AdminCustomRolesView } from "./views/roles/custom/AdminCustomRolesView";
import { AdminProgramsManagementView } from "./views/academics/programs/AdminProgramsManagementView";
import { AdminCurriculumManagementView } from "./views/academics/curriculum/AdminCurriculumManagementView";
import { AdminCategoriesManagementView } from "./views/academics/categories/AdminCategoriesManagementView";
import { AdminCourseTypesManagementView } from "./views/academics/course-types/AdminCourseTypesManagementView";
import { AdminAcademicCalendarView } from "./views/academics/calendar/AdminAcademicCalendarView";
import { AdminCoursesManagementView } from "./views/courses/AdminCoursesManagementView";
import { AdminAdmissionsManagementView } from "./views/admissions/AdminAdmissionsManagementView";
import { AdminPaymentsManagementView } from "./views/payments/AdminPaymentsManagementView";
import { AdminReportsView } from "./views/reports/AdminReportsView";
import { AdminNotificationsManagementView } from "./views/notifications/AdminNotificationsManagementView";
import { AdminSettingsView } from "./settings/AdminSettingsView";
import { AdminAuditLogsView } from "./views/audit-logs/AdminAuditLogsView";
import { AdminWorkflowView } from "./views/workflow/AdminWorkflowView";
import { MOCK_ADMIN_RECORDS } from "./views/tables/mockData";

interface AdminSectionRouterProps {
  currentSection: AdminSection;
  currentSubItem: string;
}

export function AdminSectionRouter({ currentSection, currentSubItem }: AdminSectionRouterProps) {
  if (currentSection === "dashboard") return <AdminDashboardOverview />;
  if (currentSection === "users") {
    if (currentSubItem === "teachers") return <AdminTeacherManagementView />;
    if (currentSubItem === "gemgami") return <AdminGemgamiManagementView />;
    if (currentSubItem === "admins") return <AdminAdminsManagementView />;
    return <AdminStudentManagementView />;
  }
  if (currentSection === "roles") {
    if (currentSubItem === "rbac") return <AdminRbacView />;
    if (currentSubItem === "custom-roles") return <AdminCustomRolesView />;
    return <AdminPermissionsManagementView />;
  }
  if (currentSection === "academics") {
    if (currentSubItem === "curriculum") return <AdminCurriculumManagementView />;
    if (currentSubItem === "categories") return <AdminCategoriesManagementView />;
    if (currentSubItem === "course-types") return <AdminCourseTypesManagementView />;
    if (currentSubItem === "calendar") return <AdminAcademicCalendarView />;
    return <AdminProgramsManagementView />;
  }
  if (currentSection === "courses") {
    return <AdminCoursesManagementView subItem={currentSubItem || "monitor"} />;
  }
  if (currentSection === "admissions") {
    return <AdminAdmissionsManagementView />;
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
  if (currentSection === "workflow") {
    return <AdminWorkflowView subItem={currentSubItem} />;
  }

  const title = currentSubItem || currentSection;
  return (
    <AdminDataTable
      title={title}
      subtitle={`Manage and govern your platform's ${title.toLowerCase()}.`}
      records={MOCK_ADMIN_RECORDS.default}
    />
  );
}
