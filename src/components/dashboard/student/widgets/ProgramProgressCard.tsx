"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useStudentDashboardStore } from "@/stores/student/useStudentDashboardStore";

export function ProgramProgressCard() {
  const { data } = useStudentDashboardStore();
  const prog = data.programProgress;

  // SVG Circular Meter calculation
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (prog.overallPercent / 100) * circumference;

  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-[#1C2218] border border-[#E7E5DB] dark:border-[#2C3425] shadow-2xs">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <span className="text-[10px] font-bold tracking-wider uppercase text-[#888F80] dark:text-[#9EA596]">
            Your program
          </span>
          <h2 className="text-lg font-bold text-[#1B2117] dark:text-[#EAEFE6] mt-0.5">
            {prog.programName}
          </h2>
          <p className="text-xs text-[#737A6B] dark:text-[#A1A89A] mt-0.5">
            {prog.period}
          </p>
        </div>

        <Link
          href="/dashboard/programs"
          className="w-8 h-8 rounded-full border border-[#E5E3D8] dark:border-[#2F3628] flex items-center justify-center text-[#555C4F] hover:text-[#1B2117] hover:bg-[#F4F2E9] transition-colors"
          title="View program"
        >
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Circular Progress Gauge */}
      <div className="flex flex-col items-center justify-center my-6">
        <div className="relative w-40 h-40 flex items-center justify-center">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 160 160">
            {/* Background Circle */}
            <circle
              cx="80"
              cy="80"
              r={radius}
              fill="transparent"
              stroke="#E8E5D8"
              strokeWidth="10"
              className="dark:stroke-[#2B3423]"
            />
            {/* Value Arc */}
            <circle
              cx="80"
              cy="80"
              r={radius}
              fill="transparent"
              stroke="#3B5E2F"
              strokeWidth="10"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="transition-all duration-700 ease-out"
            />
          </svg>
          <div className="absolute flex flex-col items-center justify-center text-center">
            <span className="text-3xl font-extrabold text-[#1B2117] dark:text-[#ECF0E7] leading-none">
              {prog.overallPercent}%
            </span>
            <span className="text-[11px] font-medium text-[#7D8475] dark:text-[#9EA596] mt-1">
              complete
            </span>
          </div>
        </div>

        {/* Linear progress preview bar */}
        <div className="w-full h-1.5 rounded-full bg-[#E5E2D5] dark:bg-[#2F3727] overflow-hidden mt-4">
          <div
            className="h-full bg-[#3B5E2F] rounded-full transition-all duration-500"
            style={{ width: `${prog.overallPercent}%` }}
          />
        </div>
      </div>

      {/* Split Stats */}
      <div className="flex items-center justify-between pt-2 pb-4 border-b border-[#F0EEE3] dark:border-[#283020]">
        <div>
          <span className="text-base font-extrabold text-[#1B2117] dark:text-[#ECF0E7]">
            {prog.attendancePercent}%
          </span>
          <p className="text-[10px] text-[#7A8172] dark:text-[#9DA495] font-medium">
            attendance
          </p>
        </div>

        <div className="text-right">
          <span className="text-base font-extrabold text-[#1B2117] dark:text-[#ECF0E7]">
            {prog.activeCoursesRatio}
          </span>
          <p className="text-[10px] text-[#7A8172] dark:text-[#9DA495] font-medium">
            courses active
          </p>
        </div>
      </div>

      {/* Footer Action */}
      <Link
        href="/dashboard/programs"
        className="mt-4 w-full py-2.5 px-4 rounded-xl bg-white dark:bg-[#1E241B] border border-[#E5E3D8] dark:border-[#2F3628] text-xs font-semibold text-[#1F251A] dark:text-[#ECF0E7] hover:bg-[#F4F2E9] dark:hover:bg-[#262F22] flex items-center justify-center gap-2 transition-all shadow-2xs"
      >
        <span>View program progress</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    </div>
  );
}
