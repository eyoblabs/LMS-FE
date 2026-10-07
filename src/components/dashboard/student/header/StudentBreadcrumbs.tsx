"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { useAuthStore } from "@/stores/authStore";
import { useI18n } from "@/i18n";
import { TranslationKey } from "@/i18n/types";

interface StudentBreadcrumbsProps {
  onToggleMobileSidebar?: () => void;
}

const PATH_TITLE_KEYS: Record<string, TranslationKey> = {
  "/dashboard": "studentNav.dashboard",
  "/dashboard/student": "studentNav.dashboard",
  "/dashboard/programs": "studentNav.myPrograms",
  "/dashboard/courses": "studentNav.myCourses",
  "/dashboard/calendar": "studentNav.calendar",
  "/dashboard/assignments": "studentNav.assignments",
  "/dashboard/assessments": "studentNav.assessments",
  "/dashboard/live-classes": "studentNav.liveClasses",
  "/dashboard/progress": "studentNav.progress",
  "/dashboard/messages": "studentNav.messages",
  "/dashboard/discussions": "studentNav.discussions",
  "/dashboard/library": "studentNav.digitalLibrary",
  "/dashboard/certificates": "studentNav.certificates",
  "/dashboard/notifications": "studentNav.notifications",
  "/dashboard/settings": "studentNav.profileSettings",
};

export function StudentBreadcrumbs({
  onToggleMobileSidebar,
}: StudentBreadcrumbsProps) {
  const pathname = usePathname();
  const user = useAuthStore((s) => s.user);
  const { t } = useI18n();
  const currentTitle = t(PATH_TITLE_KEYS[pathname] ?? "studentBreadcrumbs.home");

  return (
    <div className="flex items-center gap-3">
      {onToggleMobileSidebar && (
        <button
          type="button"
          className="lg:hidden p-2 rounded-lg text-[#292907] dark:text-[#ECE9DD] hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
          onClick={onToggleMobileSidebar}
          aria-label={t("studentHeader.toggleNavigationMenu")}
        >
          <Menu className="w-5 h-5" />
        </button>
      )}

      <div className="crumb text-xs text-[#737669] dark:text-[#A8AB9D] truncate min-w-0 max-w-[160px] sm:max-w-none">
        <span className="hidden sm:inline">
          {user?.name || t("studentHeader.studentFallbackName")}
        </span>
        <span className="hidden sm:inline mx-1.5 text-gray-300 dark:text-[#4A5142]">/</span>
        <b className="text-[#292907] dark:text-[#ECE9DD] font-bold">{currentTitle}</b>
      </div>
    </div>
  );
}
