"use client";

import React from "react";
import { RefreshCw, Users, BookOpen, Clock } from "lucide-react";
import { useAdminAnalyticsStore } from "@/stores/admin/useAdminAnalyticsStore";
import { useAdminUIStore } from "@/stores/admin/useAdminUIStore";
import { useI18n, formatCompactAmount, formatNumber } from "@/i18n";

function MetricCard({
  label,
  value,
  subtext,
  icon: Icon,
  iconBg,
}: {
  label: string;
  value: string;
  subtext: string;
  icon: React.ComponentType<{ className?: string }>;
  iconBg: string;
}) {
  return (
    <div className="bg-white dark:bg-[#182015] rounded-2xl p-5 border border-[#EBE8DC] dark:border-[#283522] shadow-xs flex flex-col justify-between transition-colors">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-medium text-[#7A8272] dark:text-[#A4AC9B] font-manrope">{label}</span>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${iconBg}`}>
          <Icon className="w-4 h-4" />
        </div>
      </div>
      <div>
        <p className="text-2xl font-bold font-bricolage text-[#1E281C] dark:text-[#F3F5EE] tracking-tight mb-1">
          {value}
        </p>
        <p className="text-[11px] font-manrope text-[#3E6B39] dark:text-[#7EB574] font-medium">{subtext}</p>
      </div>
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className="bg-white dark:bg-[#182015] rounded-2xl p-5 border border-[#EBE8DC] dark:border-[#283522] shadow-xs">
      <div className="h-3 w-24 rounded shimmer mb-4" />
      <div className="h-8 w-28 rounded shimmer-strong mb-2" />
      <div className="h-3 w-32 rounded shimmer" />
    </div>
  );
}

export function AdminMetricCards() {
  const { t, language } = useI18n();
  const { data, isLoading } = useAdminAnalyticsStore();
  const isSimpleMode = useAdminUIStore((s) => s.isSimpleMode);

  const deltaText = (delta: number) =>
    `${delta >= 0 ? "↗" : "↘"} ${Math.abs(delta)}% ${t("adminDashboard.vsLastMonth")}`;

  const cards = data
    ? [
        {
          label: t("adminDashboard.metricRevenue"),
          value: `ETB ${formatCompactAmount(data.totalRevenue, language)}`,
          subtext: isSimpleMode ? t("simpleAdminToday.calmRevenueNote") : deltaText(data.revenueDelta),
          icon: RefreshCw as React.ComponentType<{ className?: string }>,
          iconBg: "bg-[#F5EEDB] text-[#9E731C] dark:bg-[#2C3322] dark:text-[#D9A441]",
        },
        {
          label: t("adminDashboard.metricActiveUsers"),
          value: formatNumber(data.totalUsers, language),
          subtext: isSimpleMode ? t("simpleAdminToday.calmUsersNote") : deltaText(data.usersDelta),
          icon: Users,
          iconBg: "bg-[#F1ECE1] text-[#7A6436] dark:bg-[#2A3120] dark:text-[#CBB588]",
        },
        {
          label: t("adminDashboard.metricCoursesLive"),
          value: formatNumber(data.totalCourses, language),
          subtext: t("adminDashboard.newThisMonth", {
            n: formatNumber(data.newCoursesThisMonth, language),
          }),
          icon: BookOpen,
          iconBg: "bg-[#F3EFE7] text-[#8C7646] dark:bg-[#283020] dark:text-[#C5B382]",
        },
        {
          label: t("adminDashboard.metricPendingApprovals"),
          value: formatNumber(data.pendingApprovals, language),
          subtext: t("adminDashboard.dueToday", {
            n: formatNumber(data.pendingDueToday, language),
          }),
          icon: Clock,
          iconBg: "bg-[#F6EFE3] text-[#A67E28] dark:bg-[#2E3522] dark:text-[#E0B85C]",
        },
      ]
    : [];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {isLoading && !data
        ? [0, 1, 2, 3].map((i) => <SkeletonCard key={i} />)
        : cards.map((c) => <MetricCard key={c.label} {...c} />)}
    </div>
  );
}