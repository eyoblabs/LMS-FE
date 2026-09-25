"use client";

import React from "react";
import { Calendar, Clock, Flame, GraduationCap } from "lucide-react";
import { AcademicCalendarStats } from "@/types/admin/calendar";

interface AcademicCalendarStatsCardsProps {
  stats: AcademicCalendarStats | null;
  isLoading: boolean;
}

export function AcademicCalendarStatsCards({ stats, isLoading }: AcademicCalendarStatsCardsProps) {
  const items = [
    {
      label: "Active Term",
      value: stats?.activeSemester ?? "Semester I",
      sub: stats?.currentYear ?? "Academic Term",
      icon: Calendar,
      color: "text-[#D9A441] bg-[#FBF7EE] dark:bg-[#2A2619]",
    },
    {
      label: "Upcoming Milestones",
      value: stats?.upcomingEventsCount ?? 0,
      sub: "Scheduled institutional events",
      icon: Clock,
      color: "text-[#2C5228] bg-[#EAF1E7] dark:bg-[#1E2E1B]",
    },
    {
      label: "Liturgical Recesses",
      value: stats?.holidaysCount ?? 0,
      sub: "Church feasts & holidays",
      icon: Flame,
      color: "text-[#C27A23] bg-[#FDF5E6] dark:bg-[#2A2114]",
    },
    {
      label: "Exam Cycles",
      value: stats?.examPeriodsCount ?? 0,
      sub: "Midterm & finals scheduled",
      icon: GraduationCap,
      color: "text-[#556B3A] bg-[#EFF4EA] dark:bg-[#222E1B]",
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
          <div className="text-2xl font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD] truncate">
            {isLoading ? "—" : value}
          </div>
          <p className="text-[11px] text-[#7A8272] dark:text-[#9DA694] mt-0.5 truncate">{sub}</p>
        </div>
      ))}
    </div>
  );
}
