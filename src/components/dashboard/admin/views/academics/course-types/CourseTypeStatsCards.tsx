"use client";

import React from "react";
import { Layers, CheckCircle2, BookOpen, Users } from "lucide-react";
import { CourseTypeStats } from "@/types/admin/courseType";
import { useI18n, formatNumber, type TranslationKey } from "@/i18n";

interface CourseTypeStatsCardsProps {
  stats: CourseTypeStats | null;
  isLoading: boolean;
}

interface StatCard {
  id: string;
  labelKey: TranslationKey;
  subKey: TranslationKey;
  value: number;
  icon: typeof Layers;
  color: string;
}

export function CourseTypeStatsCards({ stats, isLoading }: CourseTypeStatsCardsProps) {
  const { t, language } = useI18n();

  const items: StatCard[] = [
    {
      id: "modalities",
      labelKey: "adminCourseTypes.statModalities",
      subKey: "adminCourseTypes.statModalitiesSub",
      value: stats?.totalTypes ?? 0,
      icon: Layers,
      color: "text-[#D9A441] bg-[#FBF7EE] dark:bg-[#2A2619]",
    },
    {
      id: "activeModalities",
      labelKey: "adminCourseTypes.statActiveModalities",
      subKey: "adminCourseTypes.statActiveModalitiesSub",
      value: stats?.activeTypes ?? 0,
      icon: CheckCircle2,
      color: "text-[#2C5228] bg-[#EAF1E7] dark:bg-[#1E2E1B]",
    },
    {
      id: "coursesAssigned",
      labelKey: "adminCourseTypes.statCoursesAssigned",
      subKey: "adminCourseTypes.statCoursesAssignedSub",
      value: stats?.totalCoursesMapped ?? 0,
      icon: BookOpen,
      color: "text-[#556B3A] bg-[#EFF4EA] dark:bg-[#222E1B]",
    },
    {
      id: "enrolledLearners",
      labelKey: "adminCourseTypes.statEnrolledLearners",
      subKey: "adminCourseTypes.statEnrolledLearnersSub",
      value: stats?.totalEnrolledStudents ?? 0,
      icon: Users,
      color: "text-[#30402C] bg-[#EAE6DC] dark:bg-[#253320]",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 font-manrope">
      {items.map(({ id, labelKey, subKey, value, icon: Icon, color }) => (
        <div
          key={id}
          className="p-4 rounded-2xl bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs relative overflow-hidden transition-all hover:shadow-sm"
        >
          {isLoading && (
            <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.8s_infinite] bg-linear-to-r from-transparent via-white/40 dark:via-white/5 to-transparent" />
          )}
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-[#7A8272] dark:text-[#9DA694]">{t(labelKey)}</span>
            <div className={`p-2 rounded-xl ${color}`}>
              <Icon className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD]">
            {isLoading ? "—" : formatNumber(value, language)}
          </div>
          <p className="text-[11px] text-[#7A8272] dark:text-[#9DA694] mt-0.5">{t(subKey)}</p>
        </div>
      ))}
    </div>
  );
}
