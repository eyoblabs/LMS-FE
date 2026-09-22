"use client";

import React, { useEffect } from "react";
import { WifiOff } from "lucide-react";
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
import { useI18n } from "@/i18n";

const STUDENT_DASHBOARD_ROLES = ["student", "committee", "admission"] as const;

function DashboardSkeleton() {
  return (
    <div className="space-y-6 pb-12 animate-pulse" aria-hidden="true">
      <div className="space-y-2">
        <div className="h-3 w-40 rounded bg-[#E6E4D8] dark:bg-[#2B3326]" />
        <div className="h-8 w-64 rounded bg-[#E6E4D8] dark:bg-[#2B3326]" />
        <div className="h-3 w-72 rounded bg-[#EFEDE2] dark:bg-[#262E21]" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-[130px] rounded-2xl bg-[#F1EFE6] dark:bg-[#20271B] border border-[#E7E5DB] dark:border-[#2C3425]"
          />
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-6">
          <div className="h-52 rounded-2xl bg-[#EFEDE2] dark:bg-[#1E241B] border border-[#E7E5DB] dark:border-[#2C3425]" />
          <div className="h-56 rounded-2xl bg-[#EFEDE2] dark:bg-[#1E241B] border border-[#E7E5DB] dark:border-[#2C3425]" />
          <div className="h-56 rounded-2xl bg-[#EFEDE2] dark:bg-[#1E241B] border border-[#E7E5DB] dark:border-[#2C3425]" />
        </div>
        <div className="lg:col-span-4 space-y-6">
          <div className="h-64 rounded-2xl bg-[#F1EFE6] dark:bg-[#20271B] border border-[#E7E5DB] dark:border-[#2C3425]" />
          <div className="h-40 rounded-2xl bg-[#ECEEE6] dark:bg-[#20271B] border border-[#DFE2D7] dark:border-[#2C3524]" />
          <div className="h-20 rounded-2xl bg-[#EFEDE2] dark:bg-[#1E241B] border border-[#E7E5DB] dark:border-[#2C3425]" />
        </div>
      </div>
    </div>
  );
}

function DashboardError({ onRetry }: { onRetry: () => void }) {
  const { t } = useI18n();
  return (
    <div className="py-16 flex flex-col items-center justify-center text-center">
      <div className="w-14 h-14 rounded-2xl bg-[#FCECE9] dark:bg-[#38201D] text-[#A64636] dark:text-[#EAA499] flex items-center justify-center mb-4">
        <WifiOff className="w-6 h-6" />
      </div>
      <h2 className="text-lg font-bold text-[#1B2117] dark:text-[#ECF0E7]">
        {t("studentDashboard.loadError")}
      </h2>
      <p className="text-sm text-[#737A6B] dark:text-[#A3AA9C] mt-1">
        {t("studentDashboard.loadErrorHint")}
      </p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-5 px-5 py-2.5 rounded-xl bg-[#283922] text-white hover:bg-[#344A2C] text-xs font-semibold transition-colors shadow-xs"
      >
        {t("studentDashboard.retry")}
      </button>
    </div>
  );
}

export default function DashboardPage() {
  const { ready, allowed } = useRoleGuard(STUDENT_DASHBOARD_ROLES);
  const { data, isLoading, hasLoaded, error, clearError, fetchDashboardData } =
    useStudentDashboardStore();

  useEffect(() => {
    if (ready && allowed) {
      fetchDashboardData();
    }
  }, [ready, allowed, fetchDashboardData]);

  if (!ready || !allowed) {
    return <BrandSplash className="min-h-[80vh]" />;
  }

  if (isLoading && !hasLoaded) {
    return <DashboardSkeleton />;
  }

  if (!data || error) {
    return (
      <DashboardError
        onRetry={() => {
          clearError();
          fetchDashboardData();
        }}
      />
    );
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