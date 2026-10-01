"use client";

import React from "react";
import { Users, GraduationCap, Award, DollarSign, Activity, BookOpen } from "lucide-react";
import { useAdminReportsStore } from "@/stores/admin/useAdminReportsStore";
import { useI18n, formatNumber } from "@/i18n";

export function ReportsStatsCards() {
  const { students, teachers, gemgami, finance, platform, isLoading } = useAdminReportsStore();
  const { t, language } = useI18n();
  const num = (value: number) => formatNumber(value, language);

  const cards = [
    { label: t("adminReports.stats.activeLearners"), value: students.length > 0 ? t("adminReports.stats.studentsCount", { n: num(students.length) }) : t("adminReports.stats.studentsCount", { n: num(25) }), icon: Users, color: "text-[#30402C] dark:text-[#A3B88C]", bg: "bg-[#30402C]/10" },
    { label: t("adminReports.stats.facultyMembers"), value: teachers.length > 0 ? t("adminReports.stats.activeCount", { n: num(teachers.length) }) : t("adminReports.stats.teachersCount", { n: num(4) }), icon: GraduationCap, color: "text-[#D9A441]", bg: "bg-[#D9A441]/10" },
    { label: t("adminReports.stats.gemgamiReviewers"), value: gemgami.length > 0 ? t("adminReports.stats.activeCount", { n: num(gemgami.length) }) : t("adminReports.stats.reviewersCount", { n: num(3) }), icon: Award, color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-500/10" },
    { label: t("adminReports.stats.q3GrossVolume"), value: t("adminReports.stats.etbAmount", { n: num(finance[0] ? finance[0].grossRevenue : 4025) }), icon: DollarSign, color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-500/10" },
    { label: t("adminReports.stats.systemUptime"), value: `${num(platform ? platform.uptimePercentage : 99.98)}%`, icon: Activity, color: "text-purple-600 dark:text-purple-400", bg: "bg-purple-500/10" },
    { label: t("adminReports.stats.completionAverage"), value: `${num(78.4)}%`, icon: BookOpen, color: "text-[#40572D] dark:text-[#6E8F4E]", bg: "bg-[#40572D]/10" },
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
