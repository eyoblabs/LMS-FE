"use client";

import React from "react";
import { useI18n } from "@/i18n";
import { useStudentProgramsStore } from "@/stores/student/useStudentProgramsStore";

export function ProgramHeroBanner() {
  const { t } = useI18n();
  const { program } = useStudentProgramsStore();
  if (!program) return null;
  const prog = program.progress;

  return (
    <div className="rounded-2xl bg-[#2C3E26] dark:bg-[#1C2918] text-white p-6 sm:p-7 shadow-xs">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left Section: Overall progress & stats */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              {prog.overallPercent}%
            </span>
            <span className="text-xs font-medium text-white/80">
              {t("studentPrograms.heroProgramComplete")}
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full max-w-md h-1.5 rounded-full bg-white/20 overflow-hidden">
            <div
              className="h-full bg-[#52B74A] rounded-full transition-all duration-500"
              style={{ width: `${prog.overallPercent}%` }}
            />
          </div>

          {/* Split Stats */}
          <div className="flex items-center gap-8 sm:gap-12 pt-2">
            <div>
              <span className="text-base font-bold block leading-none">
                {prog.attendancePercent}%
              </span>
              <span className="text-[10px] text-white/70 uppercase tracking-wider block mt-1">
                {t("studentPrograms.heroAttendance")}
              </span>
            </div>

            <div>
              <span className="text-base font-bold block leading-none">
                {prog.currentAverage}
              </span>
              <span className="text-[10px] text-white/70 uppercase tracking-wider block mt-1">
                {t("studentPrograms.heroCurrentAverage")}
              </span>
            </div>

            <div>
              <span className="text-base font-bold block leading-none">
                {prog.activeCoursesCount}
              </span>
              <span className="text-[10px] text-white/70 uppercase tracking-wider block mt-1">
                {t("studentPrograms.heroActiveCourses")}
              </span>
            </div>
          </div>
        </div>

        {/* Right Section: Next Milestone */}
        <div className="lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-8 space-y-1.5 pt-4 lg:pt-0 border-t border-white/15 lg:border-t-0">
          <span className="text-[11px] font-medium text-white/70 uppercase tracking-wider block">
            {t("studentPrograms.heroNextMilestone")}
          </span>
          <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
            {t("studentPrograms.milestoneCompleteSemester1")}
          </h2>
          <p className="text-xs text-white/75 leading-relaxed">
            {t("studentPrograms.milestoneSemester1Remaining")}
          </p>
        </div>
      </div>
    </div>
  );
}
