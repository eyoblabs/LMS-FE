"use client";

import React, { useState } from "react";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { StudentSidebarBrand } from "./StudentSidebarBrand";
import { StudentSidebarNav } from "./StudentSidebarNav";
import { StudentSidebarFooter } from "./StudentSidebarFooter";
import { useStudentDashboardStore } from "@/stores/student/useStudentDashboardStore";
import { cn } from "@/lib/utils";

export function StudentSidebar() {
  const {
    isSidebarOpen,
    setSidebarOpen,
    isSidebarCollapsed,
    toggleSidebarCollapsed,
  } = useStudentDashboardStore();

  const [isHovered, setIsHovered] = useState(false);
  const effectiveCollapsed = isSidebarCollapsed && !isHovered;

  return (
    <>
      {/* Desktop Collapsible Sidebar */}
      <aside
        onMouseEnter={() => {
          if (isSidebarCollapsed) setIsHovered(true);
        }}
        onMouseLeave={() => {
          setIsHovered(false);
        }}
        className={cn(
          "side hidden lg:flex flex-col h-screen sticky top-0 border-r border-[#E8E6DC] dark:border-[#2A2F22] z-40 bg-white dark:bg-[#1A2318] text-[#292907] dark:text-[#ECE9DD] transition-all duration-300 ease-in-out shrink-0",
          effectiveCollapsed ? "w-18" : "w-62"
        )}
      >
        <StudentSidebarBrand
          effectiveCollapsed={effectiveCollapsed}
          onToggleCollapse={toggleSidebarCollapsed}
        />
        <StudentSidebarNav effectiveCollapsed={effectiveCollapsed} />
        <StudentSidebarFooter
          effectiveCollapsed={effectiveCollapsed}
          onToggleCollapse={toggleSidebarCollapsed}
        />
      </aside>

      {/* Mobile Drawer */}
      <div className="lg:hidden">
        <Sheet open={isSidebarOpen} onOpenChange={setSidebarOpen}>
          <SheetContent
            side="left"
            className="p-0 w-72 max-w-[85vw] border-r border-[#E8E6DC] dark:border-[#2A2F22] bg-white dark:bg-[#1A2318] flex flex-col h-full"
          >
            <StudentSidebarBrand
              effectiveCollapsed={false}
              isMobile={true}
              onCloseMobile={() => setSidebarOpen(false)}
            />
            <StudentSidebarNav
              effectiveCollapsed={false}
              onItemClick={() => setSidebarOpen(false)}
            />
            <StudentSidebarFooter
              effectiveCollapsed={false}
            />
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
