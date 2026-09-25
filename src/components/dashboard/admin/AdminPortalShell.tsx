"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useAdminUIStore } from "@/stores/admin/useAdminUIStore";
import { AdminSection } from "@/types/admin";
import { AdminSidebar } from "./sidebar/AdminSidebar";
import { AdminTopbar } from "./topbar/AdminTopbar";
import { AdminDashboardOverview } from "./views/dashboard/AdminDashboardOverview";
import { AdminDataTable } from "./views/tables/AdminDataTable";
import { AdminStudentManagementView } from "./views/users/AdminStudentManagementView";
import { AdminTeacherManagementView } from "./views/teachers/AdminTeacherManagementView";
import { AdminGemgamiManagementView } from "./views/gemgami/AdminGemgamiManagementView";
import { AdminAdminsManagementView } from "./views/admins/AdminAdminsManagementView";
import { AdminReportsView } from "./views/reports/AdminReportsView";
import { AdminPermissionsManagementView } from "./views/roles/permissions/AdminPermissionsManagementView";
import { AdminRbacView } from "./views/roles/rbac/AdminRbacView";
import { AdminCustomRolesView } from "./views/roles/custom/AdminCustomRolesView";
import { AdminProgramsManagementView } from "./views/academics/programs/AdminProgramsManagementView";
import { AdminCurriculumManagementView } from "./views/academics/curriculum/AdminCurriculumManagementView";
import { AdminCategoriesManagementView } from "./views/academics/categories/AdminCategoriesManagementView";
import { AdminCourseTypesManagementView } from "./views/academics/course-types/AdminCourseTypesManagementView";
import { AdminAcademicCalendarView } from "./views/academics/calendar/AdminAcademicCalendarView";
import { AdminCoursesManagementView } from "./views/courses/AdminCoursesManagementView";
import { AdminSettingsView } from "./settings/AdminSettingsView";
import { AdminProductTour } from "./onboarding/AdminProductTour";
import { MOCK_ADMIN_RECORDS } from "./views/tables/mockData";
import { cn } from "@/lib/utils";

export function AdminPortalShell() {
  const { currentSection, currentSubItem, isSidebarCollapsed, setSidebarCollapsed, setSection } =
    useAdminUIStore();
  const [isMobile, setIsMobile] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const pathname = usePathname();

  // Sync route path to AdminUIStore on URL navigation / browser history
  useEffect(() => {
    if (!pathname) return;
    const relative = pathname.replace(/^\/dashboard\/admin\/?/, "");
    const parts = relative ? relative.split("/").filter(Boolean) : [];
    const section = (parts[0] || "dashboard") as AdminSection;
    const subItem = parts[1] || "";

    if (currentSection !== section || currentSubItem !== subItem) {
      setSection(section, subItem);
    }
  }, [pathname, currentSection, currentSubItem, setSection]);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile) setSidebarCollapsed(true);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [setSidebarCollapsed]);

  const effectiveCollapsed = isSidebarCollapsed && !isHovered;

  const renderContent = () => {
    if (currentSection === "dashboard") {
      return <AdminDashboardOverview />;
    }
    if (currentSection === "users") {
      if (currentSubItem === "teachers") {
        return <AdminTeacherManagementView />;
      }
      if (currentSubItem === "gemgami") {
        return <AdminGemgamiManagementView />;
      }
      if (currentSubItem === "admins") {
        return <AdminAdminsManagementView />;
      }
      return <AdminStudentManagementView />;
    }
    if (currentSection === "roles") {
      if (currentSubItem === "rbac") {
        return <AdminRbacView />;
      }
      if (currentSubItem === "custom-roles") {
        return <AdminCustomRolesView />;
      }
      return <AdminPermissionsManagementView />;
    }
    if (currentSection === "academics") {
      if (currentSubItem === "programs" || !currentSubItem) {
        return <AdminProgramsManagementView />;
      }
      if (currentSubItem === "curriculum") {
        return <AdminCurriculumManagementView />;
      }
      if (currentSubItem === "categories") {
        return <AdminCategoriesManagementView />;
      }
      if (currentSubItem === "course-types") {
        return <AdminCourseTypesManagementView />;
      }
      if (currentSubItem === "calendar") {
        return <AdminAcademicCalendarView />;
      }
    }
    if (currentSection === "courses") {
      return <AdminCoursesManagementView subItem={currentSubItem || "monitor"} />;
    }
    if (currentSection === "reports") {
      return <AdminReportsView title={currentSubItem || "Platform Reports"} />;
    }
    if (currentSection === "settings") {
      return <AdminSettingsView />;
    }

    const title = currentSubItem || currentSection;
    return (
      <AdminDataTable
        title={title}
        subtitle={`Manage and govern your platform's ${title.toLowerCase()}.`}
        records={MOCK_ADMIN_RECORDS.default}
      />
    );
  };

  return (
    <div className="portal-shell bg-[#F8F7F0] dark:bg-[#121610] min-h-screen text-[#1E231B] dark:text-[#ECE9DD] transition-colors">
      <AdminSidebar isMobile={isMobile} onHoverChange={setIsHovered} />
      <AdminProductTour />

      {/* Main Content Area smoothly shifting margin when sidebar hovers open so content is never covered */}
      <main
        className={cn(
          "main transition-[margin-left,width] duration-300 min-h-screen relative z-10 flex flex-col",
          isMobile
            ? "ml-0 w-full"
            : effectiveCollapsed
              ? "ml-0 md:ml-18 md:w-[calc(100%-72px)]"
              : "ml-0 md:ml-62 md:w-[calc(100%-248px)]"
        )}
      >
        <AdminTopbar />
        <div className="flex-1 p-4 sm:p-6 lg:p-8 max-w-350 w-full mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
