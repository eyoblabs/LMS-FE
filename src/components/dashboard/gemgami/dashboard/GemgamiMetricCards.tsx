"use client";

import React from "react";
import Link from "next/link";
import { GemgamiDashboardStats } from "@/types/gemgami/dashboard";
import { useI18n } from "@/i18n";

interface GemgamiMetricCardsProps {
  stats: GemgamiDashboardStats;
  liveClassCount: number;
  isLoading?: boolean;
}

export function GemgamiMetricCards({
  stats,
  liveClassCount,
  isLoading = false,
}: GemgamiMetricCardsProps) {
  const { t } = useI18n();

  const cards = [
    {
      label: t("gemgamiDashboard.kpiPending"),
      value: stats.pendingCount,
      subtext: `${stats.submittedToday} ${t("gemgamiDashboard.submittedToday")}`,
      dotColor: "bg-[#E08736]",
      href: "/dashboard/gemgami/queue",
    },
    {
      label: t("gemgamiDashboard.kpiUnderReview"),
      value: stats.underReviewCount,
      subtext: `${stats.underReviewCount} ${t("gemgamiDashboard.kpiUnderReviewSub")}`,
      dotColor: "bg-[#2563EB]",
      href: "/dashboard/gemgami/workflow",
    },
    {
      label: t("gemgamiDashboard.kpiLiveClasses"),
      value: liveClassCount,
      subtext: `${liveClassCount} ${t("gemgamiDashboard.awaitingApproval")}`,
      dotColor: "bg-[#D9A441]",
      href: "/dashboard/gemgami/live-classes",
    },
    {
      label: t("gemgamiDashboard.teacherRequests"),
      value: stats.teacherRequests,
      subtext: `${stats.teacherRequests} ${t("gemgamiDashboard.pendingVerification")}`,
      dotColor: "bg-[#30402C]",
      href: "/dashboard/gemgami/teachers",
    },
  ];

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="p-5 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] space-y-3"
          >
            <div className="h-3 w-24 rounded shimmer" />
            <div className="h-8 w-12 rounded shimmer-strong" />
            <div className="h-3 w-28 rounded shimmer-medium" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <Link
          key={card.label}
          href={card.href}
          className="relative overflow-hidden p-5 rounded-2xl bg-[#FBF9F3] dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-2xs transition-all duration-200 hover:shadow-xs hover:border-[#D9A441]/50 group"
        >
          {/* Subtle decorative curved shape in corner matching Figma */}
          <div className="absolute top-0 right-0 w-16 h-16 bg-[#F2EFE5]/50 dark:bg-[#222C1F]/40 rounded-bl-full pointer-events-none" />

          <div className="space-y-3 relative z-10">
            <span className="block text-[10px] font-bold tracking-wider text-[#77796E] dark:text-[#A8AB9D] uppercase">
              {card.label}
            </span>

            <div className="flex items-baseline gap-1.5">
              <span className="text-3xl font-bold font-bricolage text-[#292907] dark:text-[#ECE9DD]">
                {card.value}
              </span>
              <span className={`w-2 h-2 rounded-full mb-1 shrink-0 ${card.dotColor}`} />
            </div>

            <p className="text-xs text-[#77796E] dark:text-[#A8AB9D] truncate">
              {card.subtext}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}
