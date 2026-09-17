"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useStudentDashboardStore } from "@/stores/student/useStudentDashboardStore";
import { useAuthStore } from "@/stores/authStore";

export function StudentGreeting() {
  const { data } = useStudentDashboardStore();
  const user = useAuthStore((s) => s.user);

  const studentName = user?.name ? user.name.split(" ")[0] : data.greeting.studentName;

  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div className="space-y-1.5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[#858C7E] dark:text-[#9BA294]">
          {data.greeting.dateText}
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1A2016] dark:text-[#ECF0E7] flex items-center gap-2">
          <span>Selam, {studentName}</span>
          <span className="text-[#D9A441] text-2xl select-none" aria-hidden="true">✦</span>
        </h1>
        <p className="text-xs text-[#707669] dark:text-[#A4AB9D]">
          {data.greeting.subtext}
        </p>
      </div>

      <div className="flex items-center gap-3">
        {/* Browse Courses Button */}
        <Link
          href="/courses"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium bg-white dark:bg-[#1E241B] border border-[#E5E3D8] dark:border-[#2F3628] text-[#1F251A] dark:text-[#ECF0E7] hover:bg-[#F4F2E9] dark:hover:bg-[#262F22] transition-all shadow-2xs group"
        >
          <span>Browse courses</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#707669] group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
