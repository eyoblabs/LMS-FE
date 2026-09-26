"use client";

import React from "react";
import { GraduationCap, Users, BookOpen, Scroll } from "lucide-react";
import { ProgramStats } from "@/types/admin/academics";
import { useI18n, formatNumber, type TranslationKey } from "@/i18n";

interface ProgramStatsCardsProps {
  stats: ProgramStats | null;
  isLoading?: boolean;
}

export function ProgramStatsCards({ stats, isLoading }: ProgramStatsCardsProps) {
  const { t, language } = useI18n();
  const cards: {
    label: TranslationKey;
    value: number;
    sub: TranslationKey;
    subVars?: Record<string, string | number>;
    icon: typeof GraduationCap;
    color: string;
  }[] = [
    {
      label: "adminPrograms.statTotalPrograms",
      value: stats?.totalPrograms ?? 0,
      sub: "adminPrograms.statActiveOffering",
      subVars: { n: formatNumber(stats?.activePrograms ?? 0, language) },
      icon: GraduationCap,
      color: "bg-[#F3EFE6] text-[#8C6218] dark:bg-[#322A1E] dark:text-[#F3CA7E]",
    },
    {
      label: "adminPrograms.statEnrolledStudents",
      value: stats?.totalEnrollments ?? 0,
      sub: "adminPrograms.statActiveCohorts",
      icon: Users,
      color: "bg-[#EAF1E7] text-[#2C5228] dark:bg-[#1E2C1C] dark:text-[#A9DEA5]",
    },
    {
      label: "adminPrograms.statAssociatedCourses",
      value: stats?.totalCourses ?? 0,
      sub: "adminPrograms.statAcrossTracks",
      icon: BookOpen,
      color: "bg-[#EDF5FD] text-[#1E568A] dark:bg-[#1A2634] dark:text-[#88BBE6]",
    },
    {
      label: "adminPrograms.statTraditionalTracks",
      value: stats?.traditionalTracks ?? 0,
      sub: "adminPrograms.statTrackNames",
      icon: Scroll,
      color: "bg-[#FFF8EB] text-[#D9A441] dark:bg-[#2C2417] dark:text-[#EFC784]",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
      {cards.map((c) => {
        const Icon = c.icon;
        return (
          <div
            key={c.label}
            className="p-4 rounded-2xl bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694]">
                  {t(c.label)}
                </p>
                {isLoading ? (
                  <div className="space-y-1.5 mt-2">
                    <div className="w-16 h-6 rounded shimmer-medium" />
                    <div className="w-28 h-3 rounded shimmer" />
                  </div>
                ) : (
                  <>
                    <div className="text-xl font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD] mt-1">
                      {formatNumber(c.value, language)}
                    </div>
                    <p className="text-xs text-[#7B8573] dark:text-[#9DA694] mt-0.5">
                      {t(c.sub, c.subVars)}
                    </p>
                  </>
                )}
              </div>
              <div className={`p-2.5 rounded-xl ${c.color} shrink-0`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
