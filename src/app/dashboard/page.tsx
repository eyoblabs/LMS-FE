"use client";

import React, { useEffect } from "react";
import { useRoleGuard } from "@/hooks/useRoleGuard";
import {
  StudentGreeting,
  StudentStatsGrid,
  ContinueLearningCard,
  UpcomingClassesCard,
  AssignmentsCard,
  ProgramProgressCard,
  QuizNoticeCard,
  CertificatesCard,
} from "@/components/dashboard/student";
import { useStudentDashboardStore } from "@/stores/student/useStudentDashboardStore";
import BrandSplash from "@/components/ui/brand-splash";

const STUDENT_DASHBOARD_ROLES = ["student", "committee", "admission"] as const;

export default function DashboardPage() {
  const { ready, allowed } = useRoleGuard(STUDENT_DASHBOARD_ROLES);
  const { fetchDashboardData } = useStudentDashboardStore();

  useEffect(() => {
    if (ready && allowed) {
      fetchDashboardData();
    }
  }, [ready, allowed, fetchDashboardData]);

  if (!ready || !allowed) {
    return <BrandSplash className="min-h-[80vh]" />;
  }

  return (
    <div className="space-y-6 pb-12">
      {/* 1. Header Greeting */}
      <StudentGreeting />

      {/* 2. Top Stats 4-Card Grid */}
      <StudentStatsGrid />

      {/* 3. Main Split Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Primary Column (~65%) */}
        <div className="lg:col-span-8 space-y-6">
          <ContinueLearningCard />
          <UpcomingClassesCard />
          <AssignmentsCard />
        </div>

        {/* Right Secondary Column (~35%) */}
        <div className="lg:col-span-4 space-y-6">
          <ProgramProgressCard />
          <QuizNoticeCard />
          <CertificatesCard />
        </div>
      </div>
    </div>
  );
}
