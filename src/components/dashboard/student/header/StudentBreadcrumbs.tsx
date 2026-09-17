"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { useAuthStore } from "@/stores/authStore";

interface StudentBreadcrumbsProps {
  onToggleMobileSidebar?: () => void;
}

const PATH_TITLES: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/dashboard/student": "Dashboard",
  "/dashboard/programs": "My Programs",
  "/dashboard/courses": "My Courses",
  "/dashboard/calendar": "Calendar",
  "/dashboard/assignments": "Assignments",
  "/dashboard/assessments": "Assessments",
  "/dashboard/live-classes": "Live Classes",
  "/dashboard/progress": "Progress",
  "/dashboard/discussions": "Discussions",
  "/dashboard/library": "Digital Library",
  "/dashboard/certificates": "Certificates",
  "/dashboard/notifications": "Notifications",
  "/dashboard/settings": "Profile & Settings",
};

export function StudentBreadcrumbs({
  onToggleMobileSidebar,
}: StudentBreadcrumbsProps) {
  const pathname = usePathname();
  const user = useAuthStore((s) => s.user);
  const currentTitle = PATH_TITLES[pathname] || "Dashboard";

  return (
    <div className="flex items-center gap-3">
      {onToggleMobileSidebar && (
        <button
          type="button"
          className="lg:hidden p-2 rounded-lg text-[#292907] dark:text-[#ECE9DD] hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
          onClick={onToggleMobileSidebar}
          aria-label="Toggle navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>
      )}

      <div className="crumb text-xs text-[#737669] dark:text-[#A8AB9D] truncate min-w-0 max-w-[160px] sm:max-w-none">
        <span className="hidden sm:inline">{user?.name || "Student"}</span>
        <span className="hidden sm:inline mx-1.5 text-gray-300 dark:text-[#4A5142]">/</span>
        <b className="text-[#292907] dark:text-[#ECE9DD] font-bold">{currentTitle}</b>
      </div>
    </div>
  );
}
