"use client";

import React from "react";
import { AdminSidebarNavButton } from "./AdminSidebarNavButton";
import { AdminSidebarAccordion } from "./AdminSidebarAccordion";
import {
  OVERVIEW_GROUPS,
  PLATFORM_GROUPS,
  GOVERNANCE_GROUPS,
  NavGroupConfig,
} from "./adminNavConfig";

interface AdminSidebarNavProps {
  effectiveCollapsed: boolean;
}

export function AdminSidebarNav({ effectiveCollapsed }: AdminSidebarNavProps) {
  const renderSection = (title: string, groups: NavGroupConfig[], isFirst = false) => (
    <div className="space-y-0.5">
      {!effectiveCollapsed ? (
        <div className="text-[10px] font-bold tracking-wider text-[#A6A89B] dark:text-[#7E8272] px-3 pt-2 pb-0.5 uppercase select-none truncate font-manrope">
          {title}
        </div>
      ) : (
        !isFirst && <div className="w-6 h-px bg-[#E8E6DC]/80 dark:bg-[#2A2F22] mx-auto my-1.5" />
      )}
      {groups.map((group) => {
        const Icon = group.icon;
        const hasSubItems = (group.subItems?.length ?? 0) > 0;
        return hasSubItems ? (
          <AdminSidebarAccordion
            key={group.id}
            id={group.id}
            label={group.label}
            icon={Icon}
            subItems={group.subItems}
            isCollapsed={effectiveCollapsed}
          />
        ) : (
          <AdminSidebarNavButton
            key={group.id}
            id={group.id}
            label={group.label}
            iconEl={<Icon className="w-4 h-4" />}
            effectiveCollapsed={effectiveCollapsed}
          />
        );
      })}
    </div>
  );

  return (
    <nav
      data-tour="sidebar-nav"
      className="nav-container flex-1 overflow-y-auto overflow-x-hidden scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden px-2.5 py-3 space-y-3"
    >
      {renderSection("OVERVIEW", OVERVIEW_GROUPS, true)}
      {renderSection("PLATFORM", PLATFORM_GROUPS)}
      {renderSection("GOVERNANCE", GOVERNANCE_GROUPS)}
    </nav>
  );
}