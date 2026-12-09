"use client";

import React, { useState } from "react";
import { Search, Bell, Menu } from "lucide-react";
import { useAdminUIStore } from "@/stores/admin/useAdminUIStore";
import { useI18n } from "@/i18n";
import { ThemeToggle } from "@/components/ThemeToggle";
import { PortalLanguageToggle } from "@/components/shared/PortalLanguageToggle";
import { AdminGlobalSearch } from "./AdminGlobalSearch";
import { AdminProfileDropdown } from "./AdminProfileDropdown";
import { AdminHelpCenter } from "../help/AdminHelpCenter";
import { getAdminBreadcrumb } from "./adminBreadcrumbData";
import { useAdminNotificationsStore } from "@/stores/admin/useAdminNotificationsStore";

interface AdminTopbarProps {
  onToggleMobileSidebar?: () => void;
}

export function AdminTopbar({ onToggleMobileSidebar }: AdminTopbarProps) {
  const { t } = useI18n();
  const { currentSection, currentSubItem, toggleSidebar, setSection } = useAdminUIStore();
  const { unreadCount } = useAdminNotificationsStore();
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  const { sectionKey, subItemKey } = getAdminBreadcrumb(currentSection, currentSubItem);
  const sectionTitle = sectionKey ? t(sectionKey) : currentSection;
  const subItemTitle = subItemKey ? t(subItemKey) : currentSubItem;
  const handleToggleSidebar = onToggleMobileSidebar || toggleSidebar;

  return (
    <>
      <header className="topbar sticky top-0 z-30 shrink-0 flex items-center justify-between px-4 sm:px-8 py-3 bg-[#FBFAF5]/95 dark:bg-[#1B2018]/95 backdrop-blur-md border-b border-[#E8E6DC] dark:border-[#333A2E] transition-colors">
        {/* LEFT: MOBILE TOGGLE & BREADCRUMB */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-[#292907] dark:text-[#ECE9DD] hover:bg-gray-200/60 dark:hover:bg-[#2A3424] transition-colors cursor-pointer"
            onClick={handleToggleSidebar}
            aria-label={t("adminCommon.toggleSidebar")}
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="crumb text-xs text-[#737669] dark:text-[#A8AB9D] truncate min-w-0 max-w-[150px] sm:max-w-none font-manrope">
            <span className="hidden sm:inline">{t("adminBreadcrumbs.home")}</span>
            <span className="hidden sm:inline mx-1.5 text-gray-300 dark:text-[#4A5142]">/</span>
            {subItemTitle ? (
              <>
                <span className="hidden sm:inline">{sectionTitle}</span>
                <span className="hidden sm:inline mx-1.5 text-gray-300 dark:text-[#4A5142]">/</span>
                <b className="text-[#292907] dark:text-[#ECE9DD] font-bold">{subItemTitle}</b>
              </>
            ) : (
              <b className="text-[#292907] dark:text-[#ECE9DD] font-bold">{sectionTitle}</b>
            )}
          </div>
        </div>

        {/* CENTER SEARCH BAR (Desktop) */}
        <div data-tour="global-search" className="hidden md:block w-[360px] max-w-full mx-4">
          <AdminGlobalSearch placeholder={t("adminShell.searchPlaceholder")} />
        </div>

        {/* TOP RIGHT CONTROLS */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* MOBILE SEARCH TRIGGER */}
          <button
            type="button"
            className="md:hidden w-8 h-8 rounded-full border border-[#E8E6DC] dark:border-[#333A2E] bg-white dark:bg-[#242B1F] flex items-center justify-center text-gray-600 dark:text-[#C9CCBB] hover:bg-gray-50 dark:hover:bg-[#2B3325] transition-colors cursor-pointer"
            onClick={() => setIsMobileSearchOpen(!isMobileSearchOpen)}
            aria-label={t("adminCommon.search")}
            aria-expanded={isMobileSearchOpen}
          >
            <Search className="w-3.5 h-3.5" />
          </button>

          {/* THEME TOGGLE — shadcn (light / dark / system) */}
          <div data-tour="theme-toggle">
            <ThemeToggle className="w-8 h-8 rounded-full border border-[#E8E6DC] dark:border-[#333A2E] bg-white dark:bg-[#242B1F]" />
          </div>

          {/* QUICK LANGUAGE SWITCH (አማርኛ / EN) */}
          <PortalLanguageToggle />

          {/* NOTIFICATIONS BELL */}
          <button
            type="button"
            data-tour="notifications-bell"
            className="relative w-8 h-8 rounded-full bg-white dark:bg-[#242B1F] border border-[#E8E6DC] dark:border-[#333A2E] flex items-center justify-center text-gray-600 dark:text-[#C9CCBB] hover:bg-gray-50 dark:hover:bg-[#2B3325] transition-colors cursor-pointer"
            onClick={() => setSection("notifications", "all")}
            aria-label={t("adminNav.notifications")}
          >
            <Bell className="w-3.5 h-3.5" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 leading-4 text-center text-[10px] font-bold rounded-full bg-[#C84B31] text-white ring-1 ring-white dark:ring-[#242B1F] shadow-xs">
                {unreadCount > 99 ? "99+" : unreadCount}
              </span>
            )}
          </button>

          {/* USER PROFILE AVATAR DROPDOWN */}
          <div data-tour="admin-profile">
            <AdminProfileDropdown onOpenHelp={() => setIsHelpOpen(true)} />
          </div>
        </div>
      </header>

      {/* MOBILE EXPANDED SEARCH BAR */}
      {isMobileSearchOpen && (
        <div className="md:hidden px-4 pb-3 bg-[#FBFAF5] dark:bg-[#1B2018] border-b border-[#E8E6DC] dark:border-[#333A2E] animate-in slide-in-from-top-2 duration-150">
          <AdminGlobalSearch
            autoFocus
            placeholder={t("adminShell.searchPlaceholder")}
            onNavigate={() => setIsMobileSearchOpen(false)}
          />
        </div>
      )}

      {/* ADMIN HELP CENTER SHEET */}
      <AdminHelpCenter open={isHelpOpen} onClose={() => setIsHelpOpen(false)} />
    </>
  );
}
