"use client";

import React from "react";
import { FileText, Clock, CheckCircle2, XCircle, Award, UserCheck } from "lucide-react";
import { AdmissionsStats } from "@/types/admin/admissions";

interface AdmissionsStatsCardsProps {
  stats: AdmissionsStats | null;
  isLoading: boolean;
}

export function AdmissionsStatsCards({ stats, isLoading }: AdmissionsStatsCardsProps) {
  const cards = [
    { label: "Total Applications", value: stats?.totalApplications ?? 0, icon: FileText, color: "text-[#292907] dark:text-[#ECE9DD]", bg: "bg-[#292907]/5 dark:bg-[#ECE9DD]/5" },
    { label: "Pending Review", value: stats?.pendingReview ?? 0, icon: Clock, color: "text-[#D9A441]", bg: "bg-[#D9A441]/10" },
    { label: "Under Review", value: stats?.underReview ?? 0, icon: Award, color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-500/10" },
    { label: "Approved Candidates", value: stats?.approved ?? 0, icon: CheckCircle2, color: "text-[#40572D] dark:text-[#6E8F4E]", bg: "bg-[#40572D]/10" },
    { label: "Rejected / Deficient", value: stats?.rejected ?? 0, icon: XCircle, color: "text-rose-600 dark:text-rose-400", bg: "bg-rose-500/10" },
    { label: "Active Enrollments", value: stats?.totalEnrolled ?? 0, icon: UserCheck, color: "text-[#556B3A] dark:text-[#A3B88C]", bg: "bg-[#556B3A]/10" },
  ];

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5 my-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="p-3.5 rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] bg-white dark:bg-[#1E2419] shimmer">
            <div className="w-8 h-8 rounded-lg bg-black/10 dark:bg-white/10 mb-3" />
            <div className="w-12 h-5 bg-black/10 dark:bg-white/10 rounded mb-1.5" />
            <div className="w-20 h-3 bg-black/10 dark:bg-white/10 rounded" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5 my-6">
      {cards.map((c, i) => {
        const Icon = c.icon;
        return (
          <div
            key={i}
            className="p-3.5 rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] bg-white dark:bg-[#1E2419] shadow-sm hover:shadow-md transition-shadow"
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-2.5 ${c.bg} ${c.color}`}>
              <Icon className="w-4 h-4" />
            </div>
            <div className="text-xl font-bold text-[#292907] dark:text-[#ECE9DD] font-manrope">
              {c.value}
            </div>
            <div className="text-[11px] font-medium text-[#7E8272] dark:text-[#A6A89B] mt-0.5 truncate">
              {c.label}
            </div>
          </div>
        );
      })}
    </div>
  );
}
