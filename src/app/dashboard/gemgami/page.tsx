"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { useAuthStore } from "@/stores/authStore";
import { useGemgamiDashboardStore } from "@/stores/gemgami/useGemgamiDashboardStore";
import { useI18n } from "@/i18n";
import { GemgamiMetricCards } from "@/components/dashboard/gemgami/dashboard/GemgamiMetricCards";
import { TodaySubmissionsList } from "@/components/dashboard/gemgami/dashboard/TodaySubmissionsList";
import { RequiresInputWidget } from "@/components/dashboard/gemgami/dashboard/RequiresInputWidget";
import { UpcomingLiveClassesWidget } from "@/components/dashboard/gemgami/dashboard/UpcomingLiveClassesWidget";
import { GemgamiActivityChart } from "@/components/dashboard/gemgami/dashboard/GemgamiActivityChart";

export default function GemgamiDashboardPage() {
  const { t } = useI18n();
  const user = useAuthStore((s) => s.user);
  const reviewerName = user?.name?.split(" ")[0] || "Reviewer";

  const { data, isLoading, fetchDashboard } = useGemgamiDashboardStore();

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  const stats = data?.stats || {
    pendingCount: 0,
    underReviewCount: 0,
    approvedToday: 0,
    rejectedToday: 0,
    urgentCount: 0,
    totalReviewed: 0,
    teacherRequests: 0,
    submittedToday: 0,
  };

  const todaySubmissions = data?.todaySubmissions || [];
  const urgentItems = data?.urgentItems || [];
  const liveClassRequests = data?.liveClassRequests || [];

  return (
    <div className="space-y-6">
      {/* 1. Header Banner matching Figma */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-2xs">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#292907] dark:text-[#ECE9DD]">
            {t("gemgamiDashboard.greeting", { name: reviewerName })}
          </h1>
          <p className="text-xs sm:text-sm text-[#77796E] dark:text-[#A8AB9D] mt-1">
            {t("gemgamiDashboard.activitySubtitle")}
          </p>
        </div>

        <Link
          href="/dashboard/gemgami/queue"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D9A441] hover:bg-[#c99534] text-[#292907] text-xs font-bold shadow-xs transition-colors shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          <span>{t("gemgamiDashboard.startReviewing")}</span>
        </Link>
      </div>

      {/* 2. Key Performance Metric Cards (4 Cards) */}
      <GemgamiMetricCards
        stats={stats}
        liveClassCount={liveClassRequests.length}
        isLoading={isLoading}
      />

      {/* 3. Main Dashboard Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left: Today's Submissions + Activity Chart */}
        <div className="lg:col-span-2 space-y-6">
          <TodaySubmissionsList
            items={todaySubmissions}
            isLoading={isLoading}
          />
          <GemgamiActivityChart data={data?.activity} isLoading={isLoading} />
        </div>

        {/* Right: Requires Your Input Callout + Live Class Requests */}
        <div className="lg:col-span-1 space-y-6">
          <RequiresInputWidget
            items={urgentItems}
            isLoading={isLoading}
          />
          <UpcomingLiveClassesWidget
            items={liveClassRequests}
            isLoading={isLoading}
          />
        </div>
      </div>
    </div>
  );
}
