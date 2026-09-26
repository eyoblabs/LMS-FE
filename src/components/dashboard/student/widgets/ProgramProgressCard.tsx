"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, LayoutDashboard } from "lucide-react";
import { PieChart, Pie, Cell } from "recharts";
import { ChartContainer, ChartConfig } from "@/components/ui/chart";
import { useI18n, formatStudentNumber } from "@/i18n";
import { useStudentDashboardStore } from "@/stores/student/useStudentDashboardStore";

export function ProgramProgressCard() {
  const { t, language } = useI18n();
  const { data } = useStudentDashboardStore();

  if (!data) return null;

  const prog = data.programProgress;

  // Series ids stay English so `--color-complete`/`--color-remaining` keep resolving.
  const chartConfig: ChartConfig = {
    complete: { label: t("studentDashboard.programOverall"), color: "#3B5E2F" },
    // TODO(i18n): "Remaining" — donut legend label has no dictionary key
    remaining: { label: "Remaining", color: "var(--muted)" },
  };

  const donutData = [
    { name: "complete", value: prog.overallPercent, fill: "#3B5E2F" },
    { name: "remaining", value: 100 - prog.overallPercent, fill: "var(--muted)" },
  ];

  if (prog.activeCourses === 0 && !prog.programName) {
    return (
      <div className="p-6 rounded-2xl bg-white dark:bg-[#1C2218] border border-[#E7E5DB] dark:border-[#2C3425] shadow-2xs">
        <div>
          <span className="text-[10px] font-bold tracking-wider uppercase text-[#888F80] dark:text-[#9EA596]">
            {t("studentDashboard.programEyebrow")}
          </span>
          <h2 className="text-lg font-bold text-[#1B2117] dark:text-[#EAEFE6] mt-0.5">
            {t("studentDashboard.programFallbackTitle")}
          </h2>
        </div>
        <div className="p-5 rounded-xl bg-[#FAF9F5] dark:bg-[#20271B] border border-[#EFECE0] dark:border-[#2B3423] text-center mt-4">
          <div className="mx-auto w-12 h-12 rounded-2xl bg-[#EFECE2] dark:bg-[#283121] text-[#636C5C] dark:text-[#AAB2A2] flex items-center justify-center mb-3">
            <LayoutDashboard className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-bold text-[#1B2117] dark:text-[#ECF0E7]">
            {t("studentDashboard.programEmptyTitle")}
          </h3>
          <p className="text-xs text-[#737A6B] dark:text-[#A3AA9C] mt-1">
            {t("studentDashboard.programEmptyBody")}
          </p>
        </div>
      </div>
    );
  }

  // TODO(i18n): the " of " connector in "{active} of {total}" has no dictionary key
  const activeCoursesLabel = prog.programCourseCount
    ? `${formatStudentNumber(prog.activeCourses, language)} of ${formatStudentNumber(prog.programCourseCount, language)}`
    : formatStudentNumber(prog.activeCourses, language);

  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-[#1C2218] border border-[#E7E5DB] dark:border-[#2C3425] shadow-2xs">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <span className="text-[10px] font-bold tracking-wider uppercase text-[#888F80] dark:text-[#9EA596]">
            {t("studentDashboard.programEyebrow")}
          </span>
          <h2 className="text-lg font-bold text-[#1B2117] dark:text-[#EAEFE6] mt-0.5">
            {prog.programName ?? t("studentDashboard.programFallbackTitle")}
          </h2>
        </div>

        <Link
          href="/dashboard/programs"
          className="w-8 h-8 rounded-full border border-[#E5E3D8] dark:border-[#2F3628] flex items-center justify-center text-[#555C4F] hover:text-[#1B2117] hover:bg-[#F4F2E9] transition-colors"
          title={t("studentDashboard.viewProgram")}
        >
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>

      {/* SHADCN DONUT PROGRESS CHART + LEGEND */}
      <div className="flex items-center justify-center gap-4 sm:gap-6 py-5 mt-2">
        <div className="relative w-28 h-28 flex items-center justify-center shrink-0">
          <ChartContainer config={chartConfig} className="w-28 h-28 aspect-square">
            <PieChart width={112} height={112}>
              <Pie
                data={donutData}
                cx="50%"
                cy="50%"
                innerRadius={36}
                outerRadius={48}
                paddingAngle={2}
                dataKey="value"
                stroke="none"
              >
                {donutData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
            </PieChart>
          </ChartContainer>

          {/* CENTER TEXT */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
            <b className="font-bricolage text-xl font-bold text-[#1B2117] dark:text-[#ECF0E7] leading-none">
              {formatStudentNumber(prog.overallPercent, language)}%
            </b>
            <span className="text-[9px] text-[#7D8475] dark:text-[#9EA596] block mt-0.5 font-semibold">
              {t("studentDashboard.programOverall")}
            </span>
          </div>
        </div>

        {/* LEGEND */}
        <div className="space-y-2.5 text-xs text-[#7A8172] dark:text-[#A1A89A]">
          <p className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#3B5E2F] inline-block shrink-0" />
            <span>{t("studentDashboard.programOverall")}</span>
            <b className="text-[#1B2117] dark:text-[#ECF0E7] font-bold ml-auto pl-2">
              {formatStudentNumber(prog.overallPercent, language)}%
            </b>
          </p>
          {prog.attendancePercent !== null && (
            <p className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D9A441] inline-block shrink-0" />
              <span>{t("studentDashboard.programAttendance")}</span>
              <b className="text-[#1B2117] dark:text-[#ECF0E7] font-bold ml-auto pl-2">
                {formatStudentNumber(prog.attendancePercent, language)}%
              </b>
            </p>
          )}
          <p className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#708C50] inline-block shrink-0" />
            <span>{t("studentDashboard.programActiveCourses")}</span>
            <b className="text-[#1B2117] dark:text-[#ECF0E7] font-bold ml-auto pl-2">
              {activeCoursesLabel}
            </b>
          </p>
        </div>
      </div>

      {/* Footer Action */}
      <Link
        href="/dashboard/programs"
        className="mt-2 w-full py-2.5 px-4 rounded-xl bg-white dark:bg-[#1E241B] border border-[#E5E3D8] dark:border-[#2F3628] text-xs font-semibold text-[#1F251A] dark:text-[#ECF0E7] hover:bg-[#F4F2E9] dark:hover:bg-[#262F22] flex items-center justify-center gap-2 transition-all shadow-2xs"
      >
        <span>{t("studentDashboard.viewProgramProgress")}</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    </div>
  );
}