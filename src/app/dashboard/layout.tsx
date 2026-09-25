"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useRoleGuard } from "@/hooks/useRoleGuard";
import {
  StudentSidebar,
  StudentHeader,
  StudentDashboardSkeleton,
} from "@/components/dashboard/student";
import BrandSplash from "@/components/ui/brand-splash";

const STUDENT_SHELL_ROLES = ["student", "committee", "gemgami", "admission"] as const;

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isTeacherPortal = pathname?.startsWith("/dashboard/teacher");
  const isAdminPortal = pathname?.startsWith("/dashboard/admin");

  // Guard runs unconditionally (rules of hooks) but only gates the student shell.
  const { ready, allowed } = useRoleGuard(STUDENT_SHELL_ROLES);

  // 2-phase post-login loading: splash (brand) → shimmer (skeleton) → ready
  const [loadingPhase, setLoadingPhase] = useState<"splash" | "shimmer" | "ready">("splash");
  useEffect(() => {
    if (!ready || !allowed) return; // wait until auth resolves
    const splashTimer = setTimeout(() => {
      setLoadingPhase("shimmer");
    }, 1500);
    return () => clearTimeout(splashTimer);
  }, [ready, allowed]);

  useEffect(() => {
    if (loadingPhase !== "shimmer") return;
    const shimmerTimer = setTimeout(() => {
      setLoadingPhase("ready");
    }, 1500);
    return () => clearTimeout(shimmerTimer);
  }, [loadingPhase]);

  // Teacher & Admin portals render their own shell; the page-level guard handles access.
  if (isTeacherPortal || isAdminPortal) {
    return <>{children}</>;
  }

  // Never flash student chrome for unauthenticated or disallowed roles —
  // nor an empty shell while the branded splash / shimmer phases run.
  if (!ready || !allowed || loadingPhase === "splash") {
    return <BrandSplash className="min-h-screen" />;
  }

  if (loadingPhase === "shimmer") {
    return (
      <div className="h-screen w-full flex overflow-hidden bg-[#F8F7F0] dark:bg-[#141810] text-[#1E231B] dark:text-[#E8ECE2] transition-colors">
        <StudentSidebar />
        <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
          <StudentHeader />
          <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 max-w-[1400px] w-full mx-auto">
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
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 max-w-[1400px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}