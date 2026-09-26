"use client";

import React from "react";
import { Video, Calendar, Check } from "lucide-react";
import { formatStudentNumber, useI18n } from "@/i18n";
import { LiveClassesStats } from "@/types/student";

interface LiveClassesStatsGridProps {
  stats: LiveClassesStats;
}

export function LiveClassesStatsGrid({ stats }: LiveClassesStatsGridProps) {
  const { t, language } = useI18n();

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
      {/* Stat 1: Classes Today */}
      <div className="bg-white dark:bg-[#1A2117] border border-[#E8E6DC] dark:border-[#2D3528] rounded-xl p-5 flex items-center gap-4 shadow-xs">
        <div className="w-11 h-11 rounded-xl bg-[#EFF5EC] dark:bg-[#202E1B] text-[#3D5632] dark:text-[#9EC490] flex items-center justify-center shrink-0">
          <Video className="w-5 h-5" />
        </div>
        <div>
          <p className="text-xl sm:text-2xl font-bold text-[#1E231B] dark:text-[#F3F5EE] leading-tight">
            {formatStudentNumber(stats.classesToday, language)}
          </p>
          <p className="text-xs text-[#7A8272] dark:text-[#8D9685]">
            {t("studentLiveClasses.statClassToday")}
          </p>
        </div>
      </div>

      {/* Stat 2: Classes This Week */}
      <div className="bg-white dark:bg-[#1A2117] border border-[#E8E6DC] dark:border-[#2D3528] rounded-xl p-5 flex items-center gap-4 shadow-xs">
        <div className="w-11 h-11 rounded-xl bg-[#FBF5E6] dark:bg-[#332A18] text-[#8C6B1C] dark:text-[#D9A441] flex items-center justify-center shrink-0">
          <Calendar className="w-5 h-5" />
        </div>
        <div>
          <p className="text-xl sm:text-2xl font-bold text-[#1E231B] dark:text-[#F3F5EE] leading-tight">
            {formatStudentNumber(stats.classesThisWeek, language)}
          </p>
          <p className="text-xs text-[#7A8272] dark:text-[#8D9685]">
            {t("studentLiveClasses.statThisWeek")}
          </p>
        </div>
      </div>

      {/* Stat 3: Attendance */}
      <div className="bg-white dark:bg-[#1A2117] border border-[#E8E6DC] dark:border-[#2D3528] rounded-xl p-5 flex items-center gap-4 shadow-xs">
        <div className="w-11 h-11 rounded-xl bg-[#EFF5EC] dark:bg-[#202E1B] text-[#3D5632] dark:text-[#9EC490] flex items-center justify-center shrink-0">
          <Check className="w-5 h-5 stroke-[2.5]" />
        </div>
        <div>
          <p className="text-xl sm:text-2xl font-bold text-[#1E231B] dark:text-[#F3F5EE] leading-tight">
            {formatStudentNumber(stats.attendancePercent, language)}%
          </p>
          <p className="text-xs text-[#7A8272] dark:text-[#8D9685]">
            {t("studentLiveClasses.statAttendance")}
          </p>
        </div>
      </div>
    </div>
  );
}
