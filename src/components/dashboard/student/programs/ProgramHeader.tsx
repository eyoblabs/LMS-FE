"use client";

import React from "react";
import { useI18n } from "@/i18n";
import { useStudentProgramsStore } from "@/stores/student/useStudentProgramsStore";

export const ProgramHeader = () => {
  const { t } = useI18n();
  const { program } = useStudentProgramsStore();

  return (
    <div className="space-y-1.5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[#858C7E] dark:text-[#9BA294]">
            {t("studentPrograms.pretitle")}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1A2016] dark:text-[#ECF0E7] mt-0.5">
            {program.title}
          </h1>
        </div>

        <div>
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#E1EAD8] dark:bg-[#263520] text-[#30402C] dark:text-[#B5E2A8] border border-[#D0DEC4] dark:border-[#35482C]">
            {t("studentPrograms.statusEnrolledGoodStanding")}
          </span>
        </div>
      </div>

      <p className="text-xs text-[#707669] dark:text-[#A4AB9D]">
        {t("studentPrograms.subtitleDefault")}
      </p>
    </div>
  );
}
