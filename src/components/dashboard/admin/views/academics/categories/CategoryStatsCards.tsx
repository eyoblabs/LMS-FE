"use client";

import React from "react";
import { FolderTree, CheckCircle2, BookOpen, Users } from "lucide-react";
import { CategoryStats } from "@/types/admin/category";
import { useI18n } from "@/i18n";

interface CategoryStatsCardsProps {
  stats: CategoryStats | null;
  isLoading: boolean;
}

export function CategoryStatsCards({ stats, isLoading }: CategoryStatsCardsProps) {
  const { t } = useI18n();

  const items = [
    {
      label: t("adminCategories.statTotal"),
      value: stats?.totalCategories ?? 0,
      sub: t("adminCategories.statTotalSub"),
      icon: FolderTree,
      color: "text-[#D9A441] bg-[#FBF7EE] dark:bg-[#2A2619]",
    },
    {
      label: t("adminCategories.statActive"),
      value: stats?.activeCategories ?? 0,
      sub: t("adminCategories.statActiveSub"),
      icon: CheckCircle2,
      color: "text-[#2C5228] bg-[#EAF1E7] dark:bg-[#1E2E1B]",
    },
    {
      label: t("adminCategories.statMapped"),
      value: stats?.totalCoursesMapped ?? 0,
      sub: t("adminCategories.statMappedSub"),
      icon: BookOpen,
      color: "text-[#556B3A] bg-[#EFF4EA] dark:bg-[#222E1B]",
    },
    {
      label: t("adminCategories.statEnrolled"),
      value: stats?.totalStudentsEnrolled ?? 0,
      sub: t("adminCategories.statEnrolledSub"),
      icon: Users,
      color: "text-[#30402C] bg-[#EAE6DC] dark:bg-[#253320]",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 font-manrope">
      {items.map(({ label, value, sub, icon: Icon, color }) => (
        <div
          key={label}
          className="p-4 rounded-2xl bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs relative overflow-hidden transition-all hover:shadow-sm"
        >
          {isLoading && (
            <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.8s_infinite] bg-linear-to-r from-transparent via-white/40 dark:via-white/5 to-transparent" />
          )}
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-[#7A8272] dark:text-[#9DA694]">{label}</span>
            <div className={`p-2 rounded-xl ${color}`}>
              <Icon className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD]">
            {isLoading ? "—" : value}
          </div>
          <p className="text-[11px] text-[#7A8272] dark:text-[#9DA694] mt-0.5">{sub}</p>
        </div>
      ))}
    </div>
  );
}
