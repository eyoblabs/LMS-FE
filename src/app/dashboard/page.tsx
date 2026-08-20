"use client";

import { useRoleGuard } from "@/hooks/useRoleGuard";
import {
  SummaryCharts,
  ActivePrograms,
  ActiveCourses,
  UpcomingLiveClasses,
  RecentAssignments,
  AcademicProgress,
  AttendanceWidget,
} from "@/components/dashboard/student";
import BrandSplash from "@/components/ui/brand-splash";

const STUDENT_DASHBOARD_ROLES = ["student", "committee", "admission"] as const;

export default function DashboardPage() {
  const { ready, allowed } = useRoleGuard(STUDENT_DASHBOARD_ROLES);

  // Prevents a teacher/admin or unauthenticated user from flashing student content.
  if (!ready || !allowed) {
    return <BrandSplash className="min-h-[80vh]" />;
  }

  return (
    <div className="flex flex-col gap-6 pb-10">
      {/* Sticky Summary Charts Area */}
      <div className="sticky top-30 z-40 -mx-6 px-6 -mt-6 pt-6 md:-mx-8 md:px-8 md:-mt-6 md:pt-6 bg-background pb-2 border-b border-border mb-6 shadow-sm transition-colors duration-300">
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
