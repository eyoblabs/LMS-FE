"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";
import { CURRICULUM_STATUS_KEY, useI18n } from "@/i18n";
import type { TranslationKey } from "@/i18n";
import { useStudentProgramsStore } from "@/stores/student/useStudentProgramsStore";

const LOCK_REASON_KEYS: Record<string, TranslationKey> = {
  "Opens after Semester 1": "studentPrograms.lockOpensAfter",
  "Prerequisites required": "studentPrograms.lockPrerequisites",
};

export function CurriculumProgression() {
  const { t } = useI18n();
  const { program } = useStudentProgramsStore();
  if (!program) return null;
  const { year, semesters, futureYears } = program.progression;

  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-[#1C2218] border border-[#E7E5DB] dark:border-[#2C3425] shadow-2xs space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-bold tracking-wider uppercase text-[#888F80] dark:text-[#9EA596]">
            {t("studentPrograms.progressionEyebrow")}
          </span>
          <h2 className="text-lg font-bold text-[#1B2117] dark:text-[#EAEFE6] mt-0.5">
            {t("studentPrograms.progressionTitle")}
          </h2>
        </div>
        <Link
          href="/dashboard/calendar"
          className="text-xs font-semibold text-[#485040] dark:text-[#C5CCBD] hover:text-[#1F251A] flex items-center gap-1 group"
        >
          <span>{t("studentPrograms.termSchedule")}</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>

      {/* 4 Cards Progression Track */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-start">
        {/* Card 1: Year 1 Status */}
        <div className="p-4 rounded-xl bg-[#FAF9F5] dark:bg-[#20271B] border border-[#EFECE0] dark:border-[#2B3423] min-h-[160px] space-y-1">
          <h3 className="text-sm font-bold text-[#1B2117] dark:text-[#ECF0E7]">
            {year.title}
          </h3>
          <p className="text-xs text-[#707769] dark:text-[#A4AB9D]">
            {t(CURRICULUM_STATUS_KEY[year.status])}
          </p>
        </div>

        {/* Card 2: Semester 1 (Active Courses) */}
        {semesters[0] && (
          <div className="p-4 rounded-xl bg-[#FAF9F5] dark:bg-[#20271B] border border-[#EFECE0] dark:border-[#2B3423] min-h-[160px] space-y-2.5">
            <h3 className="text-sm font-bold text-[#1B2117] dark:text-[#ECF0E7]">
              {semesters[0].title}
            </h3>
            <div className="space-y-1.5">
              {!semesters[0].courses || semesters[0].courses.length === 0 ? (
                <p className="text-xs text-[#707769] dark:text-[#A4AB9D] py-2">
                  No courses enrolled yet
                </p>
              ) : (
                semesters[0].courses.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-[#E7EFE1] dark:bg-[#24331F] text-[#2D4226] dark:text-[#B2E2A6] text-xs font-medium"
                  >
                    <span className="truncate pr-2">
                      {c.isCompleted ? "✓ " : "→ "}
                      {c.name}
                    </span>
                    <span className="text-[11px] font-bold shrink-0">
                      {c.progressPercent}%
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Card 3: Semester 2 (Locked) */}
        {semesters[1] && (
          <div className="p-4 rounded-xl bg-[#FAF9F5] dark:bg-[#20271B] border border-[#EFECE0] dark:border-[#2B3423] min-h-[160px] space-y-2">
            <h3 className="text-sm font-bold text-[#1B2117] dark:text-[#ECF0E7]">
              {semesters[1].title}
            </h3>
            <div className="space-y-1 text-xs text-[#808878] dark:text-[#9DA494]">
              {semesters[1].lockReason?.map((reason, i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <Lock className="w-3 h-3 text-[#A0A798]" />
                  <span>
                    {LOCK_REASON_KEYS[reason] ? t(LOCK_REASON_KEYS[reason]) : reason}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Card 4: Future Years (Locked) */}
        {futureYears[0] && (
          <div className="p-4 rounded-xl bg-[#FAF9F5] dark:bg-[#20271B] border border-[#EFECE0] dark:border-[#2B3423] min-h-[160px] space-y-2">
            <h3 className="text-sm font-bold text-[#1B2117] dark:text-[#ECF0E7]">
              {futureYears[0].title}
            </h3>
            <div className="flex items-center gap-1.5 text-xs text-[#808878] dark:text-[#9DA494]">
              <Lock className="w-3 h-3 text-[#A0A798]" />
              <span>
                {futureYears[0].status === "locked"
                  ? t("studentPrograms.futureYearLocked")
                  : t(CURRICULUM_STATUS_KEY[futureYears[0].status])}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
