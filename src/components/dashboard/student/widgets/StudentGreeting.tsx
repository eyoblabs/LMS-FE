"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/i18n";
import { useStudentDashboardStore } from "@/stores/student/useStudentDashboardStore";

export function StudentGreeting() {
  const { t } = useI18n();
  const { data } = useStudentDashboardStore();

  if (!data) return null;

  const { greeting } = data;

  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div className="space-y-1.5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[#858C7E] dark:text-[#9BA294]">
          {/* TODO(i18n): dateText — date string baked by the API, not a dictionary key */}
          {greeting.dateText}
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1A2016] dark:text-[#ECF0E7] flex items-center gap-2">
          <span>{t("studentDashboard.greetingSelam", { name: greeting.studentName })}</span>
          <span className="text-[#D9A441] text-2xl select-none" aria-hidden="true">✦</span>
        </h1>
        <p className="text-xs text-[#707669] dark:text-[#A4AB9D]">
          {/* TODO(i18n): subtext — greeting blurb baked by the API, no dictionary key */}
          {greeting.subtext}
        </p>
      </div>

      <div className="flex items-center gap-3">
        {/* Browse Courses Button */}
        <Link
          href="/courses"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium bg-white dark:bg-[#1E241B] border border-[#E5E3D8] dark:border-[#2F3628] text-[#1F251A] dark:text-[#ECF0E7] hover:bg-[#F4F2E9] dark:hover:bg-[#262F22] transition-all shadow-2xs group"
        >
          <span>{t("studentDashboard.browseCourses")}</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#707669] group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </div>
  );
}