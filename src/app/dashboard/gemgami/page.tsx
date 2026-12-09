"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PlusCircle, Inbox, UserCheck, Video, GitBranch } from "lucide-react";
import { useAuthStore } from "@/stores/authStore";
import { useGemgamiDashboardStore } from "@/stores/gemgami/useGemgamiDashboardStore";
import { useI18n } from "@/i18n";
import { PortalQuickActions, type QuickActionItem } from "@/components/shared/PortalQuickActions";
import { PortalLiturgicalTodayCard } from "@/components/shared/PortalLiturgicalTodayCard";
import { GemgamiMetricCards } from "@/components/dashboard/gemgami/dashboard/GemgamiMetricCards";
import { TodaySubmissionsList } from "@/components/dashboard/gemgami/dashboard/TodaySubmissionsList";
import { RequiresInputWidget } from "@/components/dashboard/gemgami/dashboard/RequiresInputWidget";
import { UpcomingLiveClassesWidget } from "@/components/dashboard/gemgami/dashboard/UpcomingLiveClassesWidget";
import { GemgamiActivityChart } from "@/components/dashboard/gemgami/dashboard/GemgamiActivityChart";

export default function GemgamiDashboardPage() {
  const { t } = useI18n();
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const reviewerName = user?.name?.split(" ")[0] || "Reviewer";

  const { data, isLoading, fetchDashboard } = useGemgamiDashboardStore();

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  const quickActions: QuickActionItem[] = [
    {
      id: "queue",
      label: t("simpleGemgamiToday.reviewQueue"),
      hint: t("simpleGemgamiToday.reviewQueueHint"),
      icon: Inbox,
      onClick: () => router.push("/dashboard/gemgami/queue"),
      accent: "gold",
    },
    {
      id: "teachers",
      label: t("simpleGemgamiToday.verifyTeachers"),
      hint: t("simpleGemgamiToday.verifyTeachersHint"),
      icon: UserCheck,
      onClick: () => router.push("/dashboard/gemgami/teachers"),
      accent: "green",
    },
    {
      id: "live",
      label: t("simpleGemgamiToday.liveClearance"),
      hint: t("simpleGemgamiToday.liveClearanceHint"),
      icon: Video,
      onClick: () => router.push("/dashboard/gemgami/live-classes"),
      accent: "gold",
    },
    {
      id: "workflow",
      label: t("simpleGemgamiToday.workflowBoard"),
      hint: t("simpleGemgamiToday.workflowBoardHint"),
      icon: GitBranch,
      onClick: () => router.push("/dashboard/gemgami/workflow"),
      accent: "green",
    },
  ];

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

      {/* 1.5 Liturgical Calendar Today & Committee Quick Actions */}
      <PortalLiturgicalTodayCard onSpotlightClick={() => router.push("/dashboard/gemgami/queue")} />

      <PortalQuickActions
        title={t("simpleGemgamiToday.quickActionsTitle")}
        subtitle={t("simpleGemgamiToday.quickActionsSubtitle")}
        actions={quickActions}
        columnsClassName="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      />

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
