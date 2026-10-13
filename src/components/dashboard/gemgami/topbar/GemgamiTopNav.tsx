"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, Search, Bell } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useGemgamiUIStore } from "@/stores/gemgami/useGemgamiUIStore";
import { useI18n } from "@/i18n";
import { GemgamiGlobalSearch } from "./GemgamiGlobalSearch";
import { GemgamiProfileDropdown } from "./GemgamiProfileDropdown";

export function GemgamiTopNav() {
  const { t } = useI18n();
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const setMobileSidebarOpen = useGemgamiUIStore((s) => s.setMobileSidebarOpen);
  const badges = useGemgamiUIStore((s) => s.badges);

  return (
    <>
      <header className="topbar sticky top-0 z-30 shrink-0 flex items-center justify-between px-4 sm:px-8 py-3 bg-[#FBFAF5]/95 dark:bg-[#1B2018]/95 backdrop-blur-md border-b border-[#E8E6DC] dark:border-[#333A2E] transition-colors">
        {/* LEFT: Mobile toggle & title */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(true)}
            className="lg:hidden p-2 rounded-lg text-[#5A6B52] dark:text-[#93A085] hover:bg-[#F2F1EA] dark:hover:bg-[#2A2F22] transition-colors"
            aria-label={t("gemgamiHeader.toggleNavigationMenu")}
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2">
            <span className="font-bricolage text-base font-bold text-[#292907] dark:text-[#ECE9DD]">
              {t("gemgamiSidebar.portalName")}
            </span>
            <span className="hidden sm:inline-block text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#D9A441]/15 text-[#8C6D1F] dark:text-[#F3DC9B] border border-[#D9A441]/30">
              {t("gemgamiSidebar.committeeTitle")}
            </span>
          </div>
        </div>

        {/* CENTER: Desktop Global Search */}
        <div className="hidden md:flex items-center max-w-md w-full mx-4">
          <GemgamiGlobalSearch />
        </div>

        {/* RIGHT: Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Mobile Search Trigger */}
          <button
            type="button"
            className="md:hidden w-8 h-8 rounded-full border border-[#E8E6DC] dark:border-[#333A2E] bg-white dark:bg-[#242B1F] flex items-center justify-center text-[#5A6B52] dark:text-[#93A085] hover:bg-gray-50 dark:hover:bg-[#2B3325] transition-colors cursor-pointer"
            onClick={() => setIsMobileSearchOpen((prev) => !prev)}
            aria-label={t("gemgamiHeader.toggleMobileSearch")}
            aria-expanded={isMobileSearchOpen}
          >
            <Search className="w-3.5 h-3.5" />
          </button>

          <ThemeToggle className="w-8 h-8 rounded-full border border-[#E8E6DC] dark:border-[#333A2E] bg-white dark:bg-[#242B1F]" />

          <Link
            href="/dashboard/gemgami/notifications"
            aria-label={t("gemgamiHeader.notificationsLabel")}
            className="relative w-8 h-8 rounded-full bg-white dark:bg-[#242B1F] border border-[#E8E6DC] dark:border-[#333A2E] flex items-center justify-center text-[#5A6B52] dark:text-[#93A085] hover:bg-[#FAF9F3] dark:hover:bg-[#2A2F22] transition-colors"
          >
            <Bell className="w-3.5 h-3.5" />
            {badges.notifications > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-4 h-4 px-1 rounded-full bg-[#D9A441] text-[#292907] text-[9px] font-bold flex items-center justify-center">
                {badges.notifications}
              </span>
            )}
          </Link>

          {/* User Profile Dropdown */}
          <GemgamiProfileDropdown />
        </div>
      </header>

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
