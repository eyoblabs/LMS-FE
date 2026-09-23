"use client";

import React from "react";
import { RefreshCw, Users, BookOpen, Clock } from "lucide-react";
import { useAdminAnalyticsStore } from "@/stores/admin/useAdminAnalyticsStore";

const formatETB = (n: number) =>
  n.toLocaleString("en-US", { maximumFractionDigits: n >= 1000 ? 0 : 2 });

const deltaText = (delta: number, suffix: string) =>
  `${delta >= 0 ? "↗" : "↘"} ${Math.abs(delta)}% ${suffix}`;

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
    <div className="bg-white rounded-2xl p-5 border border-[#EBE8DC] shadow-xs flex flex-col justify-between">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-medium text-[#7A8272] font-manrope">{label}</span>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${iconBg}`}>
          <Icon className="w-4 h-4" />
        </div>
      </div>
      <div>
        <p className="text-2xl font-bold font-bricolage text-[#1E281C] tracking-tight mb-1">
          {value}
        </p>
        <p className="text-[11px] font-manrope text-[#3E6B39] font-medium">{subtext}</p>
      </div>
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl p-5 border border-[#EBE8DC] shadow-xs animate-pulse">
      <div className="h-3 w-24 bg-[#EFEEE7] rounded mb-4" />
      <div className="h-8 w-28 bg-[#EFEEE7] rounded mb-2" />
      <div className="h-3 w-32 bg-[#F3F2EB] rounded" />
    </div>
  );
}

export function AdminMetricCards() {
  const { data, isLoading } = useAdminAnalyticsStore();

  const cards = data
    ? [
        {
          label: "Platform revenue",
          value: `ETB ${formatETB(data.totalRevenue)}`,
          subtext: deltaText(data.revenueDelta, "vs last month"),
          icon: RefreshCw as React.ComponentType<{ className?: string }>,
          iconBg: "bg-[#F5EEDB] text-[#9E731C]",
        },
        {
          label: "Active users",
          value: data.totalUsers.toLocaleString(),
          subtext: deltaText(data.usersDelta, "vs last month"),
          icon: Users,
          iconBg: "bg-[#F1ECE1] text-[#7A6436]",
        },
        {
          label: "Courses live",
          value: data.totalCourses.toLocaleString(),
          subtext: `${data.newCoursesThisMonth} new this month`,
          icon: BookOpen,
          iconBg: "bg-[#F3EFE7] text-[#8C7646]",
        },
        {
          label: "Pending approvals",
          value: data.pendingApprovals.toLocaleString(),
          subtext: `${data.pendingDueToday} due today`,
          icon: Clock,
          iconBg: "bg-[#F6EFE3] text-[#A67E28]",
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