"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useAdminUIStore } from "@/stores/admin/useAdminUIStore";
import { AdminSection } from "@/types/admin";
import { AdminSidebar } from "./sidebar/AdminSidebar";
import { AdminTopbar } from "./topbar/AdminTopbar";
import { AdminSectionRouter } from "./AdminSectionRouter";
import { AdminProductTour } from "./onboarding/AdminProductTour";
import { AdminNotificationsSocketBridge } from "./notifications/AdminNotificationsSocketBridge";
import { ConnectionStatusBanner } from "@/components/shared/ConnectionStatusBanner";
import { cn } from "@/lib/utils";

export function AdminPortalShell() {
  const {
    currentSection,
    currentSubItem,
    isSidebarCollapsed,
    isLargeText,
    setSidebarCollapsed,
    setSection,
  } = useAdminUIStore();
  const [isMobile, setIsMobile] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const pathname = usePathname();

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

  return (
    <div
      className={cn(
        "portal-shell bg-[#F8F7F0] dark:bg-[#121610] min-h-screen text-[#1E231B] dark:text-[#ECE9DD] transition-colors",
        isLargeText && "elder-large-text"
      )}
    >
      <AdminSidebar isMobile={isMobile} onHoverChange={setIsHovered} />
      <ConnectionStatusBanner />
      <AdminProductTour />
      <AdminNotificationsSocketBridge />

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
          <AdminSectionRouter currentSection={currentSection} currentSubItem={currentSubItem} />
        </div>
      </main>
    </div>
  );
}
