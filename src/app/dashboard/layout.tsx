"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { useRoleGuard } from "@/hooks/useRoleGuard";
import { StudentSidebar, StudentHeader } from "@/components/dashboard/student";
import BrandSplash from "@/components/ui/brand-splash";

const STUDENT_SHELL_ROLES = ["student", "committee", "admission"] as const;

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isTeacherPortal = pathname?.startsWith("/dashboard/teacher");

  // Guard runs unconditionally (rules of hooks) but only gates the student shell.
  const { ready, allowed } = useRoleGuard(STUDENT_SHELL_ROLES);

  // Teacher portal renders its own shell; the page-level guard handles access.
  if (isTeacherPortal) {
    return <>{children}</>;
  }

  // Never flash student chrome for unauthenticated or disallowed roles.
  if (!ready || !allowed) {
    return <BrandSplash className="min-h-screen" />;
  }

  return (
    <div className="min-h-screen w-full flex bg-[#F8F7F0] dark:bg-[#141810] text-[#1E231B] dark:text-[#E8ECE2] transition-colors">
      {/* Fixed/Collapsible Sidebar */}
      <StudentSidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        <StudentHeader />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1400px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
