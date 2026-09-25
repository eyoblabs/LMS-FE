"use client";

import React from "react";
import { BookOpen, CheckCircle2, Clock, FileEdit, Archive, Users, Video } from "lucide-react";
import { CourseOversightStats } from "@/types/admin/courses";

interface CourseOversightStatsCardsProps {
  stats: CourseOversightStats | null;
  isLoading?: boolean;
}

export function CourseOversightStatsCards({ stats, isLoading }: CourseOversightStatsCardsProps) {
  const cards = [
    {
      label: "TOTAL COURSES",
      value: stats?.totalCourses ?? 0,
      sub: `${stats?.totalLessons ?? 0} total curriculum lessons`,
      icon: BookOpen,
      color: "bg-[#F3EFE6] text-[#8C6218] dark:bg-[#322A1E] dark:text-[#F3CA7E]",
    },
    {
      label: "PUBLISHED & LIVE",
      value: stats?.publishedCourses ?? 0,
      sub: "Active student registration",
      icon: CheckCircle2,
      color: "bg-[#EAF1E7] text-[#2C5228] dark:bg-[#1E2C1C] dark:text-[#A9DEA5]",
    },
    {
      label: "IN REVIEW GATE",
      value: stats?.inReviewCourses ?? 0,
      sub: "Pending Gemgami vetting",
      icon: Clock,
      color: "bg-[#FFF4E6] text-[#B85D00] dark:bg-[#332212] dark:text-[#F7A855]",
    },
    {
      label: "DRAFT STATUS",
      value: stats?.draftCourses ?? 0,
      sub: "Authoring in progress",
      icon: FileEdit,
      color: "bg-[#EDF5FD] text-[#1E568A] dark:bg-[#1A2634] dark:text-[#88BBE6]",
    },
    {
      label: "ARCHIVED COURSES",
      value: stats?.archivedCourses ?? 0,
      sub: "Hidden from public catalog",
      icon: Archive,
      color: "bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-300",
    },
    {
      label: "TOTAL ENROLLED",
      value: stats?.totalStudents ?? 0,
      sub: "Learners across all courses",
      icon: Users,
      color: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
      {cards.map((c) => {
        const Icon = c.icon;
        return (
          <div
            key={c.label}
            className="p-3.5 rounded-2xl bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs flex flex-col justify-between"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694] truncate">
                {c.label}
              </span>
              <div className={`p-1.5 rounded-lg ${c.color} shrink-0`}>
                <Icon className="w-3.5 h-3.5" />
              </div>
            </div>

            <div className="mt-2">
              {isLoading ? (
                <div className="space-y-1.5">
                  <div className="w-12 h-6 rounded shimmer-medium" />
                  <div className="w-20 h-2.5 rounded shimmer" />
                </div>
              ) : (
                <>
                  <div className="text-xl font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD]">
                    {c.value}
                  </div>
                  <p className="text-[11px] text-[#7B8573] dark:text-[#9DA694] mt-0.5 truncate">
                    {c.sub}
                  </p>
                </>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
