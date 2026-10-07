"use client";

import React from "react";
import { useI18n } from "@/i18n";
import { useStudentProgramsStore } from "@/stores/student/useStudentProgramsStore";

export const ProgramHeader = () => {
  const { t } = useI18n();
  const { program } = useStudentProgramsStore();

  if (!program) return null;

  return (
    <div className="space-y-1.5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[#858C7E] dark:text-[#9BA294]">
            {program.pretitle || t("studentPrograms.pretitle")}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1A2016] dark:text-[#ECF0E7] mt-0.5">
            {program.title}
          </h1>
        </div>

        {program.statusBadge && (
          <div>
            <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#E1EAD8] dark:bg-[#263520] text-[#30402C] dark:text-[#B5E2A8] border border-[#D0DEC4] dark:border-[#35482C]">
              {program.statusBadge}
            </span>
          </div>
        )}
      </div>

      {program.subtitle && (
        <p className="text-xs text-[#707669] dark:text-[#A4AB9D]">
          {program.subtitle}
        </p>
      )}
    </div>
  );
};
