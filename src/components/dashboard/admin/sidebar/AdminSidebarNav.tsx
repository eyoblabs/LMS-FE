"use client";

import React from "react";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  CreditCard,
  Bell,
  Settings,
} from "lucide-react";
import { useI18n, type TranslationKey } from "@/i18n";
import { cn } from "@/lib/utils";
import { AdminSidebarNavButton } from "./AdminSidebarNavButton";
import { AdminSidebarAccordion } from "./AdminSidebarAccordion";
import {
  OVERVIEW_GROUPS,
  PLATFORM_GROUPS,
  GOVERNANCE_GROUPS,
  NavGroupConfig,
} from "./adminNavConfig";
import { useAdminNotificationsStore } from "@/stores/admin/useAdminNotificationsStore";
import { useAdminUIStore } from "@/stores/admin/useAdminUIStore";
import type { AdminSection } from "@/types/admin";

interface AdminSidebarNavProps {
  effectiveCollapsed: boolean;
}

export function AdminSidebarNav({ effectiveCollapsed }: AdminSidebarNavProps) {
  const { t } = useI18n();
  const { unreadCount, fetchUnreadCount } = useAdminNotificationsStore();
  const { isSimpleMode, currentSection } = useAdminUIStore();

  React.useEffect(() => {
    fetchUnreadCount();
  }, [fetchUnreadCount]);

  if (isSimpleMode) {
    const simpleItems: {
      id: AdminSection;
      label: string;
      icon: React.ComponentType<{ className?: string }>;
      badge?: number;
      isActive?: boolean;
      defaultSubItem?: string;
    }[] = [
      { id: "dashboard", label: t("simpleAdminNav.today"), icon: LayoutDashboard },
      { id: "users", label: t("simpleAdminNav.people"), icon: Users, defaultSubItem: "students" },
      {
        id: "courses",
        label: t("simpleAdminNav.coursesAndPrograms"),
        icon: BookOpen,
        isActive: currentSection === "courses" || currentSection === "academics",
        defaultSubItem: "monitor",
      },
      { id: "payments", label: t("simpleAdminNav.payments"), icon: CreditCard, defaultSubItem: "transactions" },
      { id: "notifications", label: t("simpleAdminNav.announcements"), icon: Bell, badge: unreadCount, defaultSubItem: "email" },
      { id: "settings", label: t("simpleAdminNav.schoolSettings"), icon: Settings, defaultSubItem: "organization" },
    ];

    return (
      <nav
        data-tour="sidebar-nav"
        className={cn(
          "nav-container flex-1 overflow-y-auto overflow-x-hidden scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",
          effectiveCollapsed ? "px-2 py-4 space-y-2.5" : "px-2.5 py-4 space-y-1.5"
        )}
      >
        {simpleItems.map((item) => {
          const Icon = item.icon;
          return (
            <AdminSidebarNavButton
              key={item.id}
              id={item.id}
              label={item.label}
              iconEl={<Icon className="w-4 h-4" />}
              effectiveCollapsed={effectiveCollapsed}
              badge={item.badge}
              isActiveOverride={item.isActive}
              defaultSubItem={item.defaultSubItem}
            />
          );
        })}
      </nav>
    );
  }

  const renderSection = (
    titleKey: TranslationKey,
    groups: NavGroupConfig[],
    isFirst = false
  ) => (
    <div className={effectiveCollapsed ? "space-y-2.5" : "space-y-0.5"}>
      {!effectiveCollapsed ? (
        <div className="text-[10px] font-bold tracking-wider text-[#A6A89B] dark:text-[#7E8272] px-3 pt-2 pb-0.5 uppercase select-none truncate font-manrope">
          {t(titleKey)}
        </div>
      ) : (
        !isFirst && <div className="w-7 h-px bg-[#E8E6DC]/90 dark:bg-[#2A2F22] mx-auto my-3" />
      )}
      {groups.map((group) => {
        const Icon = group.icon;
        const hasSubItems = (group.subItems?.length ?? 0) > 0;
        const badge = group.id === "notifications" ? unreadCount : undefined;
        return hasSubItems ? (
          <AdminSidebarAccordion
            key={group.id}
            id={group.id}
            label={t(group.labelKey)}
            icon={Icon}
            subItems={group.subItems}
            isCollapsed={effectiveCollapsed}
            badge={badge}
          />
        ) : (
          <AdminSidebarNavButton
            key={group.id}
            id={group.id}
            label={t(group.labelKey)}
            iconEl={<Icon className="w-4 h-4" />}
            effectiveCollapsed={effectiveCollapsed}
            badge={badge}
          />
        );
      })}
    </div>
  );

  return (
    <nav
      data-tour="sidebar-nav"
      className={cn(
        "nav-container flex-1 overflow-y-auto overflow-x-hidden scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",
        effectiveCollapsed ? "px-2 py-4 space-y-4" : "px-2.5 py-3 space-y-3"
      )}
    >
      {renderSection("adminNav.groupOverview", OVERVIEW_GROUPS, true)}
      {renderSection("adminNav.groupPlatform", PLATFORM_GROUPS)}
      {renderSection("adminNav.groupGovernance", GOVERNANCE_GROUPS)}
    </nav>
  );
}