"use client";

import React from "react";
import { Download, Moon, Sun, ChevronDown, Bell } from "lucide-react";
import { useTheme } from "next-themes";
import { useI18n } from "@/i18n";
import { useAuthStore } from "@/stores/authStore";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function StudentHeaderControls() {
  const { theme, setTheme } = useTheme();
  const { language, setLanguage } = useI18n();
  const { user } = useAuthStore();

  const isDark = theme === "dark";
  const initials = (user?.name || "Dawit Tesfaye")
    .split(" ")
    .map((n) => n[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase() || "DT";

  return (
    <div className="flex items-center gap-2.5">
      {/* Offline Content Button */}
      <button
        type="button"
        className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#E5E3D8] dark:border-[#2F3628] bg-white dark:bg-[#1E241B] text-xs font-medium text-[#30402C] dark:text-[#C5CCBD] hover:bg-[#F4F2E9] dark:hover:bg-[#252D21] transition-all shadow-2xs"
      >
        <Download className="w-3.5 h-3.5" />
        <span>Offline content</span>
      </button>

      {/* Dark Mode Pill */}
      <button
        type="button"
        onClick={() => setTheme(isDark ? "light" : "dark")}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#E5E3D8] dark:border-[#2F3628] bg-white dark:bg-[#1E241B] text-xs font-medium text-[#2E3528] dark:text-[#E4E8DE] hover:bg-[#F4F2E9] dark:hover:bg-[#252D21] transition-all shadow-2xs"
        title="Toggle dark mode"
      >
        {isDark ? <Sun className="w-3.5 h-3.5 text-[#D9A441]" /> : <Moon className="w-3.5 h-3.5" />}
        <span className="capitalize">{isDark ? "Light" : "Dark"}</span>
      </button>

      {/* Language Selector */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#E5E3D8] dark:border-[#2F3628] bg-white dark:bg-[#1E241B] text-xs font-medium text-[#2E3528] dark:text-[#E4E8DE] hover:bg-[#F4F2E9] dark:hover:bg-[#252D21] transition-all shadow-2xs"
          >
            <span className="w-2 h-2 rounded-full bg-[#3FA84E]" />
            <span className="uppercase">{language || "EN"}</span>
            <ChevronDown className="w-3 h-3 text-[#7B8272]" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-32">
          <DropdownMenuItem onClick={() => setLanguage("en")}>English (EN)</DropdownMenuItem>
          <DropdownMenuItem onClick={() => setLanguage("am")}>አማርኛ (AM)</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Notification Bell */}
      <button
        type="button"
        className="relative p-2 rounded-full border border-[#E5E3D8] dark:border-[#2F3628] bg-white dark:bg-[#1E241B] text-[#2E3528] dark:text-[#E4E8DE] hover:bg-[#F4F2E9] dark:hover:bg-[#252D21] transition-all shadow-2xs"
        title="Notifications"
      >
        <Bell className="w-4 h-4" />
        <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#D34B36] ring-2 ring-white dark:ring-[#1E241B]" />
      </button>

      {/* User Avatar Circle */}
      <div className="flex items-center gap-1 pl-1">
        <div className="w-8 h-8 rounded-full bg-[#20271B] text-white flex items-center justify-center font-bold text-xs shadow-2xs">
          {initials}
        </div>
        <ChevronDown className="w-3 h-3 text-[#7B8272] hidden sm:block" />
      </div>
    </div>
  );
}
