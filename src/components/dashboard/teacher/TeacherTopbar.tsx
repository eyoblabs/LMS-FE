"use client";

import React, { useState, useRef, useEffect } from "react";
import { Search, Sun, Moon, Wifi, Bell, ChevronDown, Menu, User, Settings, LogOut, HelpCircle } from "lucide-react";
import { TeacherView } from "@/data/data";
import { TeacherGlobalSearch } from "./TeacherGlobalSearch";
import { TeacherHelpCenter } from "./help/TeacherHelpCenter";
import { useAuthStore } from "@/stores/authStore";
import { useTeacherSettingsStore } from "@/stores/teacher";
import { useRouter } from "next/navigation";

interface TeacherTopbarProps {
  currentView: TeacherView;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onSelectView: (view: TeacherView) => void;
  onToggleMobileSidebar?: () => void;
}

export function TeacherTopbar({
  currentView,
  darkMode,
  onToggleDarkMode,
  onSelectView,
  onToggleMobileSidebar,
}: TeacherTopbarProps) {
  const [lang, setLang] = useState<"EN" | "AM">("EN");
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const { user, logout } = useAuthStore();
  const { unreadCount } = useTeacherSettingsStore();
  const router = useRouter();
  const profileRef = useRef<HTMLDivElement>(null);

  const userInitials = (user?.name || "Dawit Tesfaye")
    .split(" ")
    .map((n) => n[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase() || "DT";

  const viewTitles: Record<TeacherView, string> = {
    dashboard: "Overview",
    courses: "My Courses",
    assignments: "Assignments",
    quizzes: "Quizzes",
    students: "Student Management",
    "live-classes": "Live Classes",
    analytics: "Learning Analytics",
    reports: "Reports",
    notifications: "Notifications",
    profile: "Profile & Settings",
    "progress-insights": "Progress Insights",
    cohorts: "Cohorts",
    certificates: "Certificates",
    moderation: "Moderation",
    "audio-feedback": "Audio Feedback",
    fees: "Course Fees",
    messages: "Messages",
    forums: "Course Forums",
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
    router.replace("/login");
  };

  return (
    <>
    <header className="topbar relative z-25 flex items-center justify-between px-4 sm:px-8 py-3 bg-[#FBFAF5] border-b border-[#E8E6DC] transition-colors">
      {/* LEFT: MOBILE TOGGLE & BREADCRUMB */}
      <div className="flex items-center gap-3">
        {onToggleMobileSidebar && (
          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-[#292907] hover:bg-gray-200/60 transition-colors"
            onClick={onToggleMobileSidebar}
            aria-label="Toggle Sidebar Menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}

        <div className="crumb text-xs text-[#737669] truncate min-w-0 max-w-[150px] sm:max-w-none">
          <span className="hidden sm:inline">Teacher portal</span>
          <span className="hidden sm:inline mx-1.5 text-gray-300">/</span>
          <b className="text-[#292907] font-bold">{viewTitles[currentView] || "Overview"}</b>
        </div>
      </div>

        {/* CENTER SEARCH BAR */}
        <div data-tour="global-search" className="hidden md:block">
          <TeacherGlobalSearch
            className="w-[360px] max-w-full"
            placeholder="Search courses, students, lessons..."
            onSelectView={onSelectView}
          />
        </div>

      {/* TOP RIGHT CONTROLS */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* MOBILE SEARCH */}
        <button
          type="button"
          className="md:hidden w-8 h-8 rounded-full border border-[#E8E6DC] bg-white flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer"
          onClick={() => setIsMobileSearchOpen((prev) => !prev)}
          aria-label="Search"
          aria-expanded={isMobileSearchOpen}
        >
          <Search className="w-3.5 h-3.5" />
        </button>

        {/* HELP CENTER */}
        <button
          type="button"
          data-tour="help-button"
          className="w-8 h-8 rounded-full border border-[#E8E6DC] bg-white flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer"
          onClick={() => setIsHelpOpen(true)}
          title="Help center"
          aria-label="Open help center"
        >
          <HelpCircle className="w-3.5 h-3.5" />
        </button>

        {/* THEME TOGGLE */}
        <button
          type="button"
          className="w-8 h-8 rounded-full border border-[#E8E6DC] bg-white flex items-center justify-center text-xs font-medium text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
          onClick={onToggleDarkMode}
          title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          aria-label="Toggle theme"
        >
          {darkMode ? <Sun className="w-3.5 h-3.5 text-amber-500" /> : <Moon className="w-3.5 h-3.5 text-gray-600" />}
        </button>

        {/* LANGUAGE TOGGLE */}
        <div className="hidden sm:flex items-center bg-[#F0F1E7] p-0.5 rounded-full border border-[#E8E6DC]">
          <button
            type="button"
            className={`px-2.5 py-1 text-xs font-bold rounded-full transition-colors cursor-pointer ${
              lang === "EN" ? "bg-[#F1DFAF] text-[#292907]" : "text-gray-600 hover:text-gray-900"
            }`}
            onClick={() => setLang("EN")}
          >
            EN
          </button>
          <button
            type="button"
            className={`px-2.5 py-1 text-xs font-bold rounded-full transition-colors cursor-pointer ${
              lang === "AM" ? "bg-[#F1DFAF] text-[#292907]" : "text-gray-600 hover:text-gray-900"
            }`}
            onClick={() => setLang("AM")}
          >
            áŠ áˆ›
          </button>
        </div>

        {/* WIFI SIGNAL INDICATOR */}
        <div className="w-8 h-8 rounded-full bg-white border border-[#E8E6DC] hidden sm:flex items-center justify-center text-gray-600">
          <Wifi className="w-3.5 h-3.5" />
        </div>

        {/* NOTIFICATIONS BELL */}
        <button
          type="button"
          data-tour="notifications-bell"
          className="relative w-8 h-8 rounded-full bg-white border border-[#E8E6DC] flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer"
          onClick={() => onSelectView("notifications")}
          aria-label="Notifications"
        >
          <Bell className="w-3.5 h-3.5" />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500" />
          )}
        </button>

        {/* USER PROFILE AVATAR DROPDOWN */}
        <div className="relative" ref={profileRef}>
          <button
            type="button"
            className={`flex items-center gap-1 bg-white border border-[#E8E6DC] rounded-full p-1 pl-1 pr-2.5 cursor-pointer hover:bg-gray-50 transition-colors ${
              isProfileOpen ? "ring-2 ring-[#7B9860]/40" : ""
            }`}
            onClick={() => setIsProfileOpen((prev) => !prev)}
            title="User menu"
            aria-label="Open user menu"
            aria-expanded={isProfileOpen}
            aria-haspopup="true"
          >
            <div className="w-7 h-7 rounded-full bg-[#1D2B20] text-white flex items-center justify-center text-xs font-bold">
              {userInitials}
            </div>
            <ChevronDown
              className={`w-3.5 h-3.5 text-gray-500 transition-transform duration-200 ${
                isProfileOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* DROPDOWN MENU */}
          {isProfileOpen && (
            <div
              className="absolute right-0 top-[calc(100%+8px)] w-48 bg-white border border-[#E8E6DC] rounded-xl shadow-lg py-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
              role="menu"
              aria-label="User menu"
            >
              <button
                type="button"
                role="menuitem"
                className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-[#292907] hover:bg-[#F5F4EE] transition-colors cursor-pointer"
                onClick={() => {
                  setIsProfileOpen(false);
                  onSelectView("profile");
                }}
              >
                <User className="w-4 h-4 text-[#737669]" />
                My Profile
              </button>

              <button
                type="button"
                role="menuitem"
                className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-[#292907] hover:bg-[#F5F4EE] transition-colors cursor-pointer"
                onClick={() => {
                  setIsProfileOpen(false);
                  onSelectView("profile");
                }}
              >
                <Settings className="w-4 h-4 text-[#737669]" />
                Settings
              </button>

              <div className="my-1.5 border-t border-[#E8E6DC]" />

              <button
                type="button"
                role="menuitem"
                className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                onClick={handleSignOut}
              >
                <LogOut className="w-4 h-4 text-red-500" />
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>

      <TeacherHelpCenter open={isHelpOpen} onClose={() => setIsHelpOpen(false)} />

    {/* MOBILE EXPANDED SEARCH BAR */}
    {isMobileSearchOpen && (
      <div className="md:hidden px-4 pb-3 bg-[#FBFAF5] border-b border-[#E8E6DC]">
        <TeacherGlobalSearch
          autoFocus
          placeholder="Search courses, students, lessons..."
          onSelectView={onSelectView}
          onNavigate={() => setIsMobileSearchOpen(false)}
        />
      </div>
    )}
    </>
  );
}

