"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, Bell, HelpCircle } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useGemgamiUIStore } from "@/stores/gemgami/useGemgamiUIStore";
import { useI18n } from "@/i18n";
import { GemgamiGlobalSearch } from "./GemgamiGlobalSearch";
import { GemgamiProfileDropdown } from "./GemgamiProfileDropdown";
import { TeacherHelpCenter } from "@/components/dashboard/teacher/help/TeacherHelpCenter";

export function GemgamiTopNav() {
  const { t } = useI18n();
  const pathname = usePathname();
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const setMobileSidebarOpen = useGemgamiUIStore((s) => s.setMobileSidebarOpen);
  const badges = useGemgamiUIStore((s) => s.badges);

  const getPageTitle = (): string => {
    if (pathname.includes("/queue")) return t("gemgamiNav.reviewQueue");
    if (pathname.includes("/workflow")) return t("gemgamiNav.approvalWorkflow");
    if (pathname.includes("/review")) return t("gemgamiNav.reviewInterface");
    if (pathname.includes("/publishing")) return t("gemgamiNav.publishing");
    if (pathname.includes("/live-classes")) return t("gemgamiNav.liveClasses");
    if (pathname.includes("/discussions")) return t("gemgamiNav.discussions");
    if (pathname.includes("/analytics")) return t("gemgamiNav.analytics");
    if (pathname.includes("/audit")) return t("gemgamiNav.auditTrail");
    if (pathname.includes("/settings")) return t("gemgamiNav.settings");
    return t("gemgamiNav.dashboard");
  };

  const currentTitle = getPageTitle();

  return (
    <>
      <header className="topbar sticky top-0 z-30 shrink-0 flex items-center justify-between px-4 sm:px-8 py-3 bg-[#FBFAF5]/95 dark:bg-[#1B2018]/95 backdrop-blur-md border-b border-[#E8E6DC] dark:border-[#333A2E] transition-colors">
        {/* LEFT: Mobile toggle & Breadcrumb matching TeacherTopbar */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(true)}
            className="lg:hidden p-2 rounded-lg text-[#292907] dark:text-[#ECE9DD] hover:bg-gray-200/60 dark:hover:bg-[#2A2F22] transition-colors cursor-pointer"
            aria-label={t("topbar.toggleSidebar")}
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="crumb text-xs text-[#737669] dark:text-[#A8AB9D] truncate min-w-0 max-w-[150px] sm:max-w-none">
            <span className="hidden sm:inline">{t("gemgamiSidebar.portalName")}</span>
            <span className="hidden sm:inline mx-1.5 text-gray-300 dark:text-[#4A5142]">/</span>
            <b className="text-[#292907] dark:text-[#ECE9DD] font-bold">{currentTitle}</b>
          </div>
        </div>

        {/* CENTER: Desktop Global Search */}
        <div className="hidden md:block">
          <GemgamiGlobalSearch className="w-[360px] max-w-full" />
        </div>

        {/* RIGHT: Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Mobile Search Trigger */}
          <button
            type="button"
            className="md:hidden w-8 h-8 rounded-full border border-[#E8E6DC] dark:border-[#333A2E] bg-white dark:bg-[#242B1F] flex items-center justify-center text-gray-600 dark:text-[#C9CCBB] hover:bg-gray-50 dark:hover:bg-[#2B3325] transition-colors cursor-pointer"
            onClick={() => setIsMobileSearchOpen((prev) => !prev)}
            aria-label={t("topbar.search")}
            aria-expanded={isMobileSearchOpen}
          >
            <Search className="w-3.5 h-3.5" />
          </button>

          {/* Theme Toggle */}
          <ThemeToggle className="w-8 h-8 rounded-full border border-[#E8E6DC] dark:border-[#333A2E] bg-white dark:bg-[#242B1F]" />

          {/* Notifications Bell */}
          <Link
            href="/dashboard/gemgami/notifications"
            aria-label={t("topbar.notifications")}
            className="relative w-8 h-8 rounded-full bg-white dark:bg-[#242B1F] border border-[#E8E6DC] dark:border-[#333A2E] flex items-center justify-center text-gray-600 dark:text-[#C9CCBB] hover:bg-gray-50 dark:hover:bg-[#2B3325] transition-colors cursor-pointer"
          >
            <Bell className="w-3.5 h-3.5" />
            {badges.notifications > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500" />
            )}
          </Link>

          {/* Help Center Button */}
          <button
            type="button"
            className="w-8 h-8 rounded-full bg-white dark:bg-[#242B1F] border border-[#E8E6DC] dark:border-[#333A2E] flex items-center justify-center text-gray-600 dark:text-[#C9CCBB] hover:bg-gray-50 dark:hover:bg-[#2B3325] transition-colors cursor-pointer"
            onClick={() => setIsHelpOpen(true)}
            title={t("help.title")}
            aria-label={t("help.title")}
          >
            <HelpCircle className="w-3.5 h-3.5" />
          </button>

          {/* User Profile Avatar Dropdown */}
          <GemgamiProfileDropdown />
        </div>
      </header>

      {/* Help Center Drawer */}
      <TeacherHelpCenter open={isHelpOpen} onClose={() => setIsHelpOpen(false)} />

      {/* MOBILE EXPANDED SEARCH BAR */}
      {isMobileSearchOpen && (
        <div className="md:hidden px-4 pb-3 pt-1 bg-[#FBFAF5] dark:bg-[#1B2018] border-b border-[#E8E6DC] dark:border-[#333A2E]">
          <GemgamiGlobalSearch
            autoFocus
            onNavigate={() => setIsMobileSearchOpen(false)}
          />
        </div>
      )}
    </>
  );
}
