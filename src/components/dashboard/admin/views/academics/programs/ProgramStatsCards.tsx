"use client";

import React from "react";
import { GraduationCap, Users, BookOpen, Scroll } from "lucide-react";
import { ProgramStats } from "@/types/admin/academics";

interface ProgramStatsCardsProps {
  stats: ProgramStats | null;
}

export function ProgramStatsCards({ stats }: ProgramStatsCardsProps) {
  const cards = [
    {
      label: "TOTAL PROGRAMS",
      value: stats?.totalPrograms ?? 0,
      sub: `${stats?.activePrograms ?? 0} actively offering`,
      icon: GraduationCap,
      color: "bg-[#F3EFE6] text-[#8C6218] dark:bg-[#322A1E] dark:text-[#F3CA7E]",
    },
    {
      label: "ENROLLED STUDENTS",
      value: stats?.totalEnrollments ?? 0,
      sub: "Active program cohorts",
      icon: Users,
      color: "bg-[#EAF1E7] text-[#2C5228] dark:bg-[#1E2C1C] dark:text-[#A9DEA5]",
    },
    {
      label: "ASSOCIATED COURSES",
      value: stats?.totalCourses ?? 0,
      sub: "Across all curriculum tracks",
      icon: BookOpen,
      color: "bg-[#EDF5FD] text-[#1E568A] dark:bg-[#1A2634] dark:text-[#88BBE6]",
    },
    {
      label: "TRADITIONAL TRACKS",
      value: stats?.traditionalTracks ?? 0,
      sub: "Zema, Qene, Metsihaf",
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
                  {c.label}
                </p>
                <div className="text-xl font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD] mt-1">
                  {c.value}
                </div>
                <p className="text-xs text-[#7B8573] dark:text-[#9DA694] mt-0.5">{c.sub}</p>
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
