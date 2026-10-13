"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { useRoleGuard } from "@/hooks/useRoleGuard";
import {
  StudentSidebar,
  StudentHeader,
  StudentDashboardSkeleton,
} from "@/components/dashboard/student";

const STUDENT_SHELL_ROLES = ["student", "committee", "gemgami", "admission"] as const;

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isTeacherPortal = pathname?.startsWith("/dashboard/teacher");
  const isAdminPortal = pathname?.startsWith("/dashboard/admin");
  const isGemgamiPortal = pathname?.startsWith("/dashboard/gemgami");

  // Guard runs unconditionally (rules of hooks) but only gates the student shell.
  const { ready, allowed } = useRoleGuard(STUDENT_SHELL_ROLES);

  // Teacher, Admin & Gemgami portals render their own shell; the page-level guard handles access.
  if (isTeacherPortal || isAdminPortal || isGemgamiPortal) {
    return <>{children}</>;
  }

  // Shimmer skeleton instead of splash logo while checking session / role
  if (!ready || !allowed) {
    return (
      <div className="h-screen w-full flex overflow-hidden bg-[#F8F7F0] dark:bg-[#141810] text-[#1E231B] dark:text-[#E8ECE2] transition-colors">
        <StudentSidebar />
        <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
          <StudentHeader />
          <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 max-w-350 w-full mx-auto">
            <StudentDashboardSkeleton />
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-full flex overflow-hidden bg-[#F8F7F0] dark:bg-[#141810] text-[#1E231B] dark:text-[#E8ECE2] transition-colors">
      {/* Fixed/Collapsible Sidebar */}
      <StudentSidebar />

      {/* Main Content Area with Permanent Topbar and Scrollable Body */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <StudentHeader />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 max-w-350 w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}