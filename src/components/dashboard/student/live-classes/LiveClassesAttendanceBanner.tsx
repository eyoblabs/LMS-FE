"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface LiveClassesAttendanceBannerProps {
  attendancePercent: number;
}

export function LiveClassesAttendanceBanner({
  attendancePercent,
}: LiveClassesAttendanceBannerProps) {
  return (
    <div className="bg-white dark:bg-[#1A2117] border border-[#E8E6DC] dark:border-[#2D3528] rounded-xl p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xs">
      {/* Left Info */}
      <div className="space-y-1">
        <span className="text-[10px] font-bold tracking-wider text-[#7A8272] dark:text-[#8D9685] uppercase">
          YOUR ATTENDANCE
        </span>
        <h2 className="text-base sm:text-lg font-bold text-[#1E231B] dark:text-[#F3F5EE] tracking-tight">
          Academic attendance record
        </h2>
        <p className="text-xs sm:text-sm text-[#666D5D] dark:text-[#9EA894]">
          Attendance contributes to your Zema Bet program standing this term.
        </p>
      </div>

      {/* Right Stat & Action */}
      <div className="flex items-center gap-6 self-start md:self-auto">
        <div className="text-left md:text-right">
          <p className="text-2xl sm:text-3xl font-bold text-[#1E231B] dark:text-[#F3F5EE] leading-tight">
            {attendancePercent}%
          </p>
          <p className="text-xs text-[#7A8272] dark:text-[#8D9685]">
            overall attendance
          </p>
        </div>

        <Link
          href="/dashboard/progress"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#D5D2C7] dark:border-[#384333] bg-white dark:bg-[#1A2117] text-xs sm:text-sm font-medium text-[#292907] dark:text-[#E8EBE3] hover:bg-[#F4F3EB] dark:hover:bg-[#232B1E] transition-colors"
        >
          View progress
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
