"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Search, Bell, ChevronDown, Menu, User, Settings, LogOut, HelpCircle, Globe } from "lucide-react";
import { TeacherView } from "@/data/data";
import { TeacherGlobalSearch } from "./TeacherGlobalSearch";
import { TeacherHelpCenter } from "./help/TeacherHelpCenter";
import { useAuthStore } from "@/stores/authStore";
import { useTeacherSettingsStore } from "@/stores/teacher";
import { useI18n } from "@/i18n";
import { ThemeToggle } from "@/components/ThemeToggle";
import { PortalLanguageToggle } from "@/components/shared/PortalLanguageToggle";

interface TeacherTopbarProps {
  currentView: TeacherView;
  onSelectView: (view: TeacherView) => void;
  onToggleMobileSidebar?: () => void;
}

export function TeacherTopbar({
  currentView,
  onSelectView,
  onToggleMobileSidebar,
}: TeacherTopbarProps) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const { user, logout } = useAuthStore();
  const { unreadCount } = useTeacherSettingsStore();
  const { language, setLanguage, t } = useI18n();
  const profileRef = useRef<HTMLDivElement>(null);

  const userInitials = (user?.name || t("common.defaultTeacherName"))
    .split(" ")
    .map((n) => n[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase() || t("common.defaultTeacherInitials");

  const viewTitles: Record<TeacherView, string> = {
    dashboard: t("titles.dashboard"),
    courses: t("titles.courses"),
    assignments: t("titles.assignments"),
    quizzes: t("titles.quizzes"),
    students: t("titles.students"),
    "live-classes": t("titles.liveClasses"),
    analytics: t("titles.analytics"),
    reports: t("titles.reports"),
    notifications: t("titles.notifications"),
    profile: t("titles.profile"),
    "progress-insights": t("titles.progressInsights"),
    cohorts: t("titles.cohorts"),
    certificates: t("titles.certificates"),
    moderation: t("titles.moderation"),
    "audio-feedback": t("titles.audioFeedback"),
    fees: t("titles.fees"),
    messages: t("titles.messages"),
    forums: t("titles.forums"),
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setIsProfileOpen(false);
      }
    };
    if (isProfileOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isProfileOpen]);

  // Close dropdown on Escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsProfileOpen(false);
    };
    if (isProfileOpen) {
      document.addEventListener("keydown", handleEsc);
    }
    return () => document.removeEventListener("keydown", handleEsc);
  }, [isProfileOpen]);

  const handleSignOut = async () => {
    setIsProfileOpen(false);
    try {
      await logout();
    } catch {
      // Even if backend logout fails, redirect to login
    }
    window.location.href = "/login";
  };

  return (
    <>
      <header className="topbar sticky top-0 z-30 shrink-0 flex items-center justify-between px-4 sm:px-8 py-3 bg-[#FBFAF5]/95 dark:bg-[#1B2018]/95 backdrop-blur-md border-b border-[#E8E6DC] dark:border-[#333A2E] transition-colors">
        {/* LEFT: MOBILE TOGGLE & BREADCRUMB */}
        <div className="flex items-center gap-3">
          {onToggleMobileSidebar && (
            <button
              type="button"
              className="md:hidden p-2 rounded-lg text-[#292907] hover:bg-gray-200/60 transition-colors"
              onClick={onToggleMobileSidebar}
              aria-label={t("topbar.toggleSidebar")}
            >
              <Menu className="w-5 h-5" />
            </button>
          )}

          <div className="crumb text-xs text-[#737669] dark:text-[#A8AB9D] truncate min-w-0 max-w-[150px] sm:max-w-none">
            <span className="hidden sm:inline">{t("topbar.portal")}</span>
            <span className="hidden sm:inline mx-1.5 text-gray-300 dark:text-[#4A5142]">/</span>
            <b className="text-[#292907] dark:text-[#ECE9DD] font-bold">{viewTitles[currentView] || t("titles.dashboard")}</b>
          </div>
        </div>

        {/* CENTER SEARCH BAR */}
        <div data-tour="global-search" className="hidden md:block">
          <TeacherGlobalSearch
            className="w-[360px] max-w-full"
            placeholder={t("topbar.searchPlaceholder")}
            onSelectView={onSelectView}
          />
        </div>

        {/* TOP RIGHT CONTROLS */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* MOBILE SEARCH */}
          <button
            type="button"
            className="md:hidden w-8 h-8 rounded-full border border-[#E8E6DC] dark:border-[#333A2E] bg-white dark:bg-[#242B1F] flex items-center justify-center text-gray-600 dark:text-[#C9CCBB] hover:bg-gray-50 dark:hover:bg-[#2B3325] transition-colors cursor-pointer"
            onClick={() => setIsMobileSearchOpen((prev) => !prev)}
            aria-label={t("topbar.search")}
            aria-expanded={isMobileSearchOpen}
          >
            <Search className="w-3.5 h-3.5" />
          </button>

          {/* THEME TOGGLE — shadcn (light / dark / system) */}
          <ThemeToggle className="w-8 h-8 rounded-full border border-[#E8E6DC] dark:border-[#333A2E] bg-white dark:bg-[#242B1F]" />

          {/* QUICK LANGUAGE SWITCH (አማርኛ / EN) */}
          <PortalLanguageToggle />

          {/* NOTIFICATIONS BELL */}
          <button
            type="button"
            data-tour="notifications-bell"
            className="relative w-8 h-8 rounded-full bg-white dark:bg-[#242B1F] border border-[#E8E6DC] dark:border-[#333A2E] flex items-center justify-center text-gray-600 dark:text-[#C9CCBB] hover:bg-gray-50 dark:hover:bg-[#2B3325] transition-colors cursor-pointer"
            onClick={() => onSelectView("notifications")}
            aria-label={t("topbar.notifications")}
          >
            <Bell className="w-3.5 h-3.5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500" />
            )}
          </button>

          {/* HELP CENTER BUTTON */}
          <button
            type="button"
            data-tour="help-button"
            className="w-8 h-8 rounded-full bg-white dark:bg-[#242B1F] border border-[#E8E6DC] dark:border-[#333A2E] flex items-center justify-center text-gray-600 dark:text-[#C9CCBB] hover:bg-gray-50 dark:hover:bg-[#2B3325] transition-colors cursor-pointer"
            onClick={() => setIsHelpOpen(true)}
            title={t("help.title")}
            aria-label={t("help.title")}
          >
            <HelpCircle className="w-3.5 h-3.5" />
          </button>

          {/* USER PROFILE AVATAR DROPDOWN */}
          <div className="relative" ref={profileRef}>
            <button
              type="button"
              className={`flex items-center gap-1 bg-white dark:bg-[#242B1F] border border-[#E8E6DC] dark:border-[#333A2E] rounded-full p-1 pl-1 pr-2.5 cursor-pointer hover:bg-gray-50 dark:hover:bg-[#2B3325] transition-colors ${isProfileOpen ? "ring-2 ring-[#7B9860]/40" : ""
                }`}
              onClick={() => setIsProfileOpen((prev) => !prev)}
              title={t("topbar.userMenu")}
              aria-label={t("common.openUserMenu")}
              aria-expanded={isProfileOpen}
              aria-haspopup="true"
            >
              <div className="w-7 h-7 rounded-full bg-[#1D2B20] text-white flex items-center justify-center text-xs font-bold overflow-hidden relative">
                {user?.avatarUrl || user?.avatar ? (
                  <Image
                    src={user.avatarUrl || user.avatar!}
                    alt={user.name || "Teacher"}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                ) : (
                  userInitials
                )}
              </div>
              <ChevronDown
                className={`w-3.5 h-3.5 text-gray-500 dark:text-[#A8AB9D] transition-transform duration-200 ${isProfileOpen ? "rotate-180" : ""
                  }`}
              />
            </button>

            {/* DROPDOWN MENU */}
            {isProfileOpen && (
              <div
                className="absolute right-0 top-[calc(100%+8px)] w-52 bg-white dark:bg-[#242B1F] border border-[#E8E6DC] dark:border-[#333A2E] rounded-xl shadow-lg py-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                role="menu"
                aria-label={t("topbar.userMenu")}
              >
                <button
                  type="button"
                  role="menuitem"
                  className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-[#292907] dark:text-[#ECE9DD] hover:bg-[#F5F4EE] dark:hover:bg-[#2B3325] transition-colors cursor-pointer"
                  onClick={() => {
                    setIsProfileOpen(false);
                    onSelectView("profile");
                  }}
                >
                  <User className="w-4 h-4 text-[#737669] dark:text-[#A8AB9D]" />
                  {t("topbar.myProfile")}
                </button>

                <button
                  type="button"
                  role="menuitem"
                  className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-[#292907] dark:text-[#ECE9DD] hover:bg-[#F5F4EE] dark:hover:bg-[#2B3325] transition-colors cursor-pointer"
                  onClick={() => {
                    setIsProfileOpen(false);
                    onSelectView("profile");
                  }}
                >
                  <Settings className="w-4 h-4 text-[#737669] dark:text-[#A8AB9D]" />
                  {t("topbar.settings")}
                </button>

                {/* HELP CENTER — includes the guided product tour */}
                <button
                  type="button"
                  role="menuitem"
                  data-tour="help-button"
                  className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-[#292907] dark:text-[#ECE9DD] hover:bg-[#F5F4EE] dark:hover:bg-[#2B3325] transition-colors cursor-pointer"
                  onClick={() => {
                    setIsProfileOpen(false);
                    setIsHelpOpen(true);
                  }}
                >
                  <HelpCircle className="w-4 h-4 text-[#737669] dark:text-[#A8AB9D]" />
                  {t("help.title")}
                </button>

                {/* LANGUAGE SWITCHER — always available, incl. small screens where the
                  inline topbar toggle is hidden */}
                <div className="px-4 py-2.5">
                  <div className="flex items-center gap-3">
                    <Globe className="w-4 h-4 text-[#737669] dark:text-[#A8AB9D]" />
                    <span className="text-sm text-[#292907] dark:text-[#ECE9DD]">
                      {t("topbar.language")}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center bg-[#F0F1E7] dark:bg-[#1C211A] p-0.5 rounded-full border border-[#E8E6DC] dark:border-[#333A2E]">
                    <button
                      type="button"
                      className={`flex-1 px-2.5 py-1 text-xs font-bold rounded-full transition-colors cursor-pointer ${language === "en" ? "bg-[#F1DFAF] dark:bg-[#3A4230] dark:text-[#F1DFAF] text-[#292907]" : "text-gray-600 dark:text-[#A8AB9D] hover:text-gray-900 dark:hover:text-[#ECE9DD]"
                        }`}
                      onClick={() => setLanguage("en")}
                      aria-pressed={language === "en"}
                    >
                      EN
                    </button>
                    <button
                      type="button"
                      className={`flex-1 px-2.5 py-1 text-xs font-bold rounded-full transition-colors cursor-pointer ${language === "am" ? "bg-[#F1DFAF] dark:bg-[#3A4230] dark:text-[#F1DFAF] text-[#292907]" : "text-gray-600 dark:text-[#A8AB9D] hover:text-gray-900 dark:hover:text-[#ECE9DD]"
                        }`}
                      onClick={() => setLanguage("am")}
                      aria-pressed={language === "am"}
                    >
                      አማ
                    </button>
                  </div>
                </div>

                <div className="my-1.5 border-t border-[#E8E6DC] dark:border-[#333A2E]" />

                <button
                  type="button"
                  role="menuitem"
                  className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-600  transition-colors cursor-pointer"
                  onClick={handleSignOut}
                >
                  <LogOut className="w-4 h-4 text-red-500" />
                  {t("topbar.signOut")}
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <TeacherHelpCenter open={isHelpOpen} onClose={() => setIsHelpOpen(false)} />

      {/* MOBILE EXPANDED SEARCH BAR */}
      {isMobileSearchOpen && (
        <div className="md:hidden px-4 pb-3 bg-[#FBFAF5] dark:bg-[#1B2018] border-b border-[#E8E6DC] dark:border-[#333A2E]">
          <TeacherGlobalSearch
            autoFocus
            placeholder={t("topbar.searchPlaceholder")}
            onSelectView={onSelectView}
            onNavigate={() => setIsMobileSearchOpen(false)}
          />
        </div>
      )}
    </>
  );
}

