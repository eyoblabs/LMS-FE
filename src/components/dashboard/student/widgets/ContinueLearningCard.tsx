"use client";

import React from "react";
import Link from "next/link";
import { Play, ArrowRight } from "lucide-react";
import { useStudentDashboardStore } from "@/stores/student/useStudentDashboardStore";

export function ContinueLearningCard() {
  const { data } = useStudentDashboardStore();
  const item = data.continueLearning;

  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-[#1C2218] border border-[#E7E5DB] dark:border-[#2C3425] shadow-2xs">
      <div className="flex items-center justify-between mb-4">
        <div>
          <span className="text-[10px] font-bold tracking-wider uppercase text-[#888F80] dark:text-[#9EA596]">
            Resume your study
          </span>
          <h2 className="text-lg font-bold text-[#1B2117] dark:text-[#EAEFE6] mt-0.5">
            Continue learning
          </h2>
        </div>
        <Link
          href="/dashboard/courses"
          className="text-xs font-semibold text-[#485040] dark:text-[#C5CCBD] hover:text-[#1F251A] flex items-center gap-1 group"
        >
          <span>My courses</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>

      <div className="flex flex-col md:flex-row items-start md:items-center gap-5 p-4 rounded-xl bg-[#FAF9F5] dark:bg-[#20271B] border border-[#EFECE0] dark:border-[#2B3423]">
        {/* Thumbnail Preview */}
        <div className="w-full md:w-36 h-24 rounded-lg bg-[#44583E] text-white flex items-center justify-center font-bold text-[11px] tracking-wider text-center p-2 shrink-0 select-none shadow-xs">
          {item.thumbnailLabel}
        </div>

        {/* Course Details & Progress */}
        <div className="flex-1 min-w-0 space-y-2 w-full">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#F2EDE2] dark:bg-[#342D1C] text-[#7A6330] dark:text-[#E2BD63]">
              {item.programType}
            </span>
          </div>

          <div>
            <h3 className="text-base font-bold text-[#1B2117] dark:text-[#ECF0E7] truncate">
              {item.courseTitle}
            </h3>
            <p className="text-xs text-[#707769] dark:text-[#A3AA9B] mt-0.5 truncate">
              {item.moduleInfo}
            </p>
          </div>

          <div className="flex items-center gap-3 pt-1">
            <div className="flex-1 h-2 rounded-full bg-[#E5E2D5] dark:bg-[#2F3727] overflow-hidden">
              <div
                className="h-full bg-[#416834] rounded-full transition-all duration-500"
                style={{ width: `${item.progressPercent}%` }}
              />
            </div>
            <span className="text-xs font-bold text-[#2A3B24] dark:text-[#A9DD9C] shrink-0">
              {item.progressPercent}%
            </span>
          </div>

          <p className="text-[11px] text-[#838A7C] dark:text-[#969D8F] pt-0.5">
            {item.lastAccessed}
          </p>
        </div>

        {/* Continue Action */}
        <Link
          href={`/dashboard/courses/${item.id}`}
          className="w-full md:w-auto self-end md:self-center px-5 py-2.5 rounded-xl bg-[#283922] text-white hover:bg-[#344A2C] text-xs font-semibold flex items-center justify-center gap-2 shrink-0 transition-colors shadow-xs"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>Continue</span>
        </Link>
      </div>
    </div>
  );
}
