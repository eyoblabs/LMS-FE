"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, Bell } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { StudentBreadcrumbs } from "./StudentBreadcrumbs";
import { StudentGlobalSearch } from "../search/StudentGlobalSearch";
import { StudentProfileDropdown } from "./StudentProfileDropdown";
import { useStudentDashboardStore } from "@/stores/student/useStudentDashboardStore";
import { useStudentNotificationsStore } from "@/stores/student/useStudentNotificationsStore";
import { useI18n } from "@/i18n";

export function StudentHeader() {
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const { toggleSidebar } = useStudentDashboardStore();
  const unreadCount = useStudentNotificationsStore((s) => s.unreadCount);
  const { t } = useI18n();

  return (
    <>
      <header className="topbar sticky top-0 z-30 shrink-0 flex items-center justify-between px-4 sm:px-8 py-3 bg-[#FBFAF5]/95 dark:bg-[#1B2018]/95 backdrop-blur-md border-b border-[#E8E6DC] dark:border-[#333A2E] transition-colors">
        {/* LEFT: MOBILE TOGGLE & BREADCRUMB */}
        <StudentBreadcrumbs onToggleMobileSidebar={toggleSidebar} />

        {/* CENTER: SEARCH BAR (Desktop) */}
        <div className="hidden md:block">
          <StudentGlobalSearch />
        </div>

        {/* RIGHT CONTROLS */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Mobile Search Toggle Button */}
          <button
            type="button"
            className="md:hidden w-8 h-8 rounded-full border border-[#E8E6DC] dark:border-[#333A2E] bg-white dark:bg-[#242B1F] flex items-center justify-center text-gray-600 dark:text-[#C9CCBB] hover:bg-gray-50 dark:hover:bg-[#2B3325] transition-colors cursor-pointer"
            onClick={() => setIsMobileSearchOpen((prev) => !prev)}
            aria-label={t("studentHeader.toggleMobileSearch")}
            aria-expanded={isMobileSearchOpen}
          >
            <Search className="w-3.5 h-3.5" />
          </button>

          {/* THEME TOGGLE (Same as teacher) */}
          <ThemeToggle className="w-8 h-8 rounded-full border border-[#E8E6DC] dark:border-[#333A2E] bg-white dark:bg-[#242B1F]" />

          {/* NOTIFICATIONS BELL (Same as teacher) */}
          <Link
            href="/dashboard/notifications"
            className="relative w-8 h-8 rounded-full bg-white dark:bg-[#242B1F] border border-[#E8E6DC] dark:border-[#333A2E] flex items-center justify-center text-gray-600 dark:text-[#C9CCBB] hover:bg-gray-50 dark:hover:bg-[#2B3325] transition-colors cursor-pointer"
            aria-label={t("studentHeader.notificationsLabel")}
          >
            <Bell className="w-3.5 h-3.5" />
            {unreadCount > 0 && <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500" />}
          </Link>

          {/* USER PROFILE AVATAR DROPDOWN (Same as teacher) */}
          <StudentProfileDropdown />
        </div>
      </header>

      {/* MOBILE SEARCH BAR ACCORDION */}
      {isMobileSearchOpen && (
        <div className="md:hidden px-4 py-2.5 bg-[#FBFAF5] dark:bg-[#1B2018] border-b border-[#E8E6DC] dark:border-[#333A2E] animate-in fade-in duration-150">
          <StudentGlobalSearch
            className="w-full"
            autoFocus={true}
            onNavigate={() => setIsMobileSearchOpen(false)}
          />
        </div>
      )}
    </>
  );
}
