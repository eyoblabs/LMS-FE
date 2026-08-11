"use client";

import React, { useState } from "react";
import { Search, Sun, Moon, Wifi, Bell, ChevronDown, Menu } from "lucide-react";
import { TeacherView } from "@/data/data";
import { useAuthStore } from "@/app/stores/authStore";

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
  const { user } = useAuthStore();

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
  };

  return (
    <header className="topbar flex items-center justify-between px-4 sm:px-8 py-3 bg-[#FBFAF5] border-b border-[#E8E6DC] transition-colors">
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

        <div className="crumb text-xs text-[#737669]">
          Teacher portal <span className="mx-1.5 text-gray-300">/</span>{" "}
          <b className="text-[#292907] font-bold">{viewTitles[currentView] || "Overview"}</b>
        </div>
      </div>

      {/* CENTER SEARCH BAR */}
      <div className="relative w-[360px] max-w-full hidden md:block">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search courses, students, lessons..."
          className="w-full h-10 pl-10 pr-4 bg-white border border-[#E8E6DC] rounded-[10px] text-xs focus:outline-none focus:ring-2 focus:ring-[#7B9860]"
        />
      </div>

      {/* TOP RIGHT CONTROLS */}
      <div className="flex items-center gap-2 sm:gap-3">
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
        <div className="flex items-center bg-[#F0F1E7] p-0.5 rounded-full border border-[#E8E6DC]">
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
            አማ
          </button>
        </div>

        {/* WIFI SIGNAL INDICATOR */}
        <div className="w-8 h-8 rounded-full bg-white border border-[#E8E6DC] hidden sm:flex items-center justify-center text-gray-600">
          <Wifi className="w-3.5 h-3.5" />
        </div>

        {/* NOTIFICATIONS BELL */}
        <button
          type="button"
          className="relative w-8 h-8 rounded-full bg-white border border-[#E8E6DC] flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer"
          onClick={() => onSelectView("notifications")}
          aria-label="Notifications"
        >
          <Bell className="w-3.5 h-3.5" />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500" />
        </button>

        {/* USER PROFILE AVATAR DROPDOWN */}
        <div
          className="flex items-center gap-1 bg-white border border-[#E8E6DC] rounded-full p-1 pl-1 pr-2.5 cursor-pointer hover:bg-gray-50 transition-colors"
          onClick={() => onSelectView("profile")}
          title="View profile & settings"
        >
          <div className="w-7 h-7 rounded-full bg-[#1D2B20] text-white flex items-center justify-center text-xs font-bold">
            {userInitials}
          </div>
          <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
        </div>
      </div>
    </header>
  );
}
