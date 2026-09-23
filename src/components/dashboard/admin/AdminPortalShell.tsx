"use client";

import React, { useEffect, useState } from "react";
import { useAdminUIStore } from "@/stores/admin/useAdminUIStore";
import { AdminSidebar } from "./sidebar/AdminSidebar";
import { AdminTopbar } from "./topbar/AdminTopbar";
import { AdminDashboardOverview } from "./views/dashboard/AdminDashboardOverview";
import { AdminDataTable } from "./views/tables/AdminDataTable";
import { AdminReportsView } from "./views/reports/AdminReportsView";
import { AdminSettingsView } from "./settings/AdminSettingsView";
import { AdminProductTour } from "./onboarding/AdminProductTour";
import { MOCK_ADMIN_RECORDS } from "./views/tables/mockData";
import { cn } from "@/lib/utils";

export function AdminPortalShell() {
  const { currentSection, currentSubItem, isSidebarCollapsed, setSidebarCollapsed } =
    useAdminUIStore();
  const [isMobile, setIsMobile] = useState(false);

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

  const renderContent = () => {
    if (currentSection === "dashboard") {
      return <AdminDashboardOverview />;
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
      <AdminSidebar isMobile={isMobile} />
      <AdminProductTour />

      {/* Main Content Area matching TeacherPortalShell margin & width */}
      <main
        className={cn(
          "main transition-all duration-300 min-h-screen relative z-10 flex flex-col",
          isMobile
            ? "ml-0 w-full"
            : isSidebarCollapsed
            ? "ml-0 md:ml-[72px] md:w-[calc(100%-72px)]"
            : "ml-0 md:ml-[248px] md:w-[calc(100%-248px)]"
        )}
      >
        <AdminTopbar />
        <div className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1400px] w-full mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
