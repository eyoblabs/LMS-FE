"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/authStore";
import {
  SummaryCharts,
  ActivePrograms,
  ActiveCourses,
  UpcomingLiveClasses,
  RecentAssignments,
  AcademicProgress,
  AttendanceWidget,
} from "@/components/dashboard/student";

export default function DashboardPage() {
  const { user } = useAuthStore();
  const router = useRouter();

  // Redirect teachers and admins to their portals
  useEffect(() => {
    if (user?.role === "teacher") {
      router.replace("/dashboard/teacher");
    } else if (user?.role === "admin") {
      router.replace("/dashboard/admin");
    }
  }, [user, router]);

  // If teacher or admin, render loading state while redirecting
  if (user?.role === "teacher" || user?.role === "admin") {
    return (
      <div className="flex h-[80vh] w-full items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-6 pb-10">
      {/* Sticky Summary Charts Area */}
      <div className="sticky top-[120px] z-40 -mx-6 px-6 -mt-6 pt-6 md:-mx-8 md:px-8 md:-mt-6 md:pt-6 bg-background pb-2 border-b border-border mb-6 shadow-sm transition-colors duration-300">
        <SummaryCharts />
      </div>
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Column Area */}
        <div className="flex-2 flex flex-col gap-6">
          <ActivePrograms />
          <ActiveCourses />
          <UpcomingLiveClasses />
          <RecentAssignments />
        </div>

        {/* Right Sidebar Area */}
        <div className="flex-1 flex flex-col gap-6">
          <AcademicProgress />
          <AttendanceWidget />
        </div>
      </div>
    </div>
  );
}
