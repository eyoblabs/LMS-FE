"use client";

import React, { useState } from "react";
import { useAdminUIStore } from "@/stores/admin/useAdminUIStore";
import { AdminSidebarBrand } from "./AdminSidebarBrand";
import { AdminSidebarNav } from "./AdminSidebarNav";
import { AdminSidebarFooter } from "./AdminSidebarFooter";
import { cn } from "@/lib/utils";

interface AdminSidebarProps {
  isMobile?: boolean;
  onHoverChange?: (hovered: boolean) => void;
}

export function AdminSidebar({ isMobile = false, onHoverChange }: AdminSidebarProps) {
  const { isSidebarCollapsed, toggleSidebar } = useAdminUIStore();
  const [isHovered, setIsHovered] = useState(false);

  const hoverOpen = true;
  const effectiveCollapsed = isSidebarCollapsed && (hoverOpen ? !isHovered : true);

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobile && !isSidebarCollapsed && (
        <div
          role="presentation"
          onClick={toggleSidebar}
          className="fixed inset-0 bg-black/60 z-30 transition-opacity md:hidden"
        />
      )}

      <aside
        onMouseEnter={() => {
          if (hoverOpen && isSidebarCollapsed && !isMobile) {
            setIsHovered(true);
            onHoverChange?.(true);
          }
        }}
        onMouseLeave={() => {
          if (!isMobile) {
            setIsHovered(false);
            onHoverChange?.(false);
          }
        }}
        data-tour="admin-sidebar"
        className={cn(
          "side transition-all duration-300 ease-in-out bg-white dark:bg-[#1a2318] text-[#292907] dark:text-[#ECE9DD] flex flex-col shrink-0 select-none",
          isMobile
            ? `fixed inset-y-0 left-0 w-62 z-40 shadow-2xl ${
                isSidebarCollapsed ? "-translate-x-full" : "translate-x-0"
              }`
            : `fixed top-0 left-0 h-screen border-r border-[#E8E6DC] dark:border-[#2A2F22] z-30 ${
                effectiveCollapsed
                  ? "sidebar-collapsed -translate-x-full md:translate-x-0 w-18"
                  : "translate-x-0 shadow-2xl md:shadow-none w-62"
              }`
        )}
      >
        <AdminSidebarBrand
          effectiveCollapsed={effectiveCollapsed}
          isMobile={isMobile}
          onToggleCollapse={toggleSidebar}
        />

        <AdminSidebarNav effectiveCollapsed={effectiveCollapsed} />

        <AdminSidebarFooter
          effectiveCollapsed={effectiveCollapsed}
          onToggleCollapse={toggleSidebar}
        />
      </aside>
    </>
  );
}
