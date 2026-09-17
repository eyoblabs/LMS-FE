"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useStudentDashboardStore } from "@/stores/student/useStudentDashboardStore";

export function QuizNoticeCard() {
  const { data } = useStudentDashboardStore();

  return (
    <div className="p-5 rounded-2xl bg-[#ECEEE6] dark:bg-[#20271B] border border-[#DFE2D7] dark:border-[#2C3524] shadow-2xs">
      <span className="text-[10px] font-bold tracking-wider uppercase text-[#737A6A] dark:text-[#9DA494]">
        Up next
      </span>
      <h3 className="text-base font-bold text-[#1D2318] dark:text-[#ECF0E7] mt-1">
        {data.quizNotice.title}
      </h3>
      <p className="text-xs text-[#6E7565] dark:text-[#A3AA9A] mt-1 leading-relaxed">
        {data.quizNotice.description}
      </p>

      <Link
        href="/dashboard/courses"
        className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#283922] text-white hover:bg-[#344A2C] text-xs font-semibold transition-colors shadow-xs"
      >
        <span>View learning path</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    </div>
  );
}
