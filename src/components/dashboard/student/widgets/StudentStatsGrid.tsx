"use client";

import React, { useMemo } from "react";
import { BookOpen, FolderGit2, BarChart3, CheckSquare } from "lucide-react";
import { useI18n, formatStudentNumber } from "@/i18n";
import { useStudentDashboardStore } from "@/stores/student/useStudentDashboardStore";
import type {
  StudentDashboardIconType,
  StudentDashboardMetric,
} from "@/types/student/dashboard";

const STAT_ICONS: Record<
  StudentDashboardIconType,
  { icon: typeof BookOpen; bg: string; color: string }
> = {
  programs: {
    icon: BookOpen,
    bg: "bg-[#E3EBDC] dark:bg-[#253320]",
    color: "text-[#34482E] dark:text-[#A7D89B]",
  },
  courses: {
    icon: FolderGit2,
    bg: "bg-[#E3EBDC] dark:bg-[#253320]",
    color: "text-[#34482E] dark:text-[#A7D89B]",
  },
  progress: {
    icon: BarChart3,
    bg: "bg-[#F7EDD9] dark:bg-[#3B3019]",
    color: "text-[#A87920] dark:text-[#E2B755]",
  },
  attendance: {
    icon: CheckSquare,
    bg: "bg-[#E3EBDC] dark:bg-[#253320]",
    color: "text-[#34482E] dark:text-[#A7D89B]",
  },
};

export function StudentStatsGrid() {
  const { t, language } = useI18n();
  const { data } = useStudentDashboardStore();

  const metrics = useMemo<StudentDashboardMetric[]>(() => {
    const m = data?.metrics;
    if (!m) return [];
    return [
      {
        id: "programs",
        label: t("studentDashboard.statProgramsLabel"),
        value: m.activePrograms,
        subtext: t("studentDashboard.statProgramsSubtext", { n: m.activePrograms }),
        iconType: "programs",
      },
      {
        id: "courses",
        label: t("studentDashboard.statCoursesLabel"),
        value: m.activeCourses,
        subtext: t("studentDashboard.statCoursesSubtext", { n: m.inProgressCourses }),
        iconType: "courses",
      },
      {
        id: "progress",
        label: t("studentDashboard.statProgressLabel"),
        value: `${formatStudentNumber(m.overallProgress, language)}%`,
        subtext: t("studentDashboard.statProgressSubtext", { n: m.activeCourses }),
        iconType: "progress",
      },
      {
        id: "attendance",
        label: t("studentDashboard.statAttendanceLabel"),
        value: m.attendancePercent === null ? "—" : `${formatStudentNumber(m.attendancePercent, language)}%`,
        subtext:
          m.scheduledSessions > 0
            ? t("studentDashboard.statAttendanceRatio", {
                attended: m.attendedSessions,
                scheduled: m.scheduledSessions,
              })
            : t("studentDashboard.statAttendanceEmpty"),
        iconType: "attendance",
      },
    ];
  }, [data, t, language]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric) => {
        const { icon: Icon, bg, color } = STAT_ICONS[metric.iconType];

        return (
          <div
            key={metric.id}
            className="p-5 rounded-2xl bg-white dark:bg-[#1C2218] border border-[#E7E5DB] dark:border-[#2C3425] shadow-2xs flex flex-col justify-between min-h-[130px] hover:border-[#D5D2C2] dark:hover:border-[#3C4733] transition-all"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#737A6C] dark:text-[#9BA393]">
                {metric.label}
              </span>
              <div className={`w-8 h-8 rounded-lg ${bg} flex items-center justify-center ${color}`}>
                <Icon className="w-4 h-4" />
              </div>
            </div>

            <div className="mt-3">
              <span className="text-3xl font-bold tracking-tight text-[#1C2217] dark:text-[#ECF0E7]">
                {metric.value}
              </span>
              <p className="text-xs mt-1 font-medium text-[#767D6E] dark:text-[#9CA394]">
                {metric.subtext}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}