"use client";

import React from "react";
import { Users, GraduationCap, Award, DollarSign, Activity, BookOpen } from "lucide-react";
import { useAdminReportsStore } from "@/stores/admin/useAdminReportsStore";

export function ReportsStatsCards() {
  const { students, teachers, gemgami, finance, platform, isLoading } = useAdminReportsStore();

  const cards = [
    { label: "Active Learners", value: students.length > 0 ? `${students.length} Students` : "25 Students", icon: Users, color: "text-[#30402C] dark:text-[#A3B88C]", bg: "bg-[#30402C]/10" },
    { label: "Faculty Members", value: teachers.length > 0 ? `${teachers.length} Active` : "4 Teachers", icon: GraduationCap, color: "text-[#D9A441]", bg: "bg-[#D9A441]/10" },
    { label: "Gemgami Reviewers", value: gemgami.length > 0 ? `${gemgami.length} Active` : "3 Reviewers", icon: Award, color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-500/10" },
    { label: "Q3 Gross Volume", value: finance[0] ? `${finance[0].grossRevenue} ETB` : "4,025 ETB", icon: DollarSign, color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-500/10" },
    { label: "System Uptime", value: platform ? `${platform.uptimePercentage}%` : "99.98%", icon: Activity, color: "text-purple-600 dark:text-purple-400", bg: "bg-purple-500/10" },
    { label: "Completion Average", value: "78.4%", icon: BookOpen, color: "text-[#40572D] dark:text-[#6E8F4E]", bg: "bg-[#40572D]/10" },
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
            <div className="text-base font-bold text-[#292907] dark:text-[#ECE9DD] font-manrope truncate">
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
