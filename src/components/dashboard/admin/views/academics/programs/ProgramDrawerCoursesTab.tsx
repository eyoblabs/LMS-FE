"use client";

import React from "react";
import { GraduationCap } from "lucide-react";
import { AcademicProgram } from "@/types/admin/academics";
import { useI18n, formatNumber } from "@/i18n";

interface ProgramDrawerCoursesTabProps {
  courses?: AcademicProgram["courses"];
}

export function ProgramDrawerCoursesTab({ courses }: ProgramDrawerCoursesTabProps) {
  const { t, language } = useI18n();

  return (
    <div className="space-y-2.5">
      <p className="font-bold text-[11px] uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694]">
        {t("adminPrograms.sequenceLabel", { n: formatNumber(courses?.length || 0, language) })}
      </p>
      {courses?.map((c) => (
        <div
          key={c.id}
          className="p-3 rounded-xl bg-[#F8F7F0] dark:bg-[#1E2519] border border-[#E8E6DC] dark:border-[#2A3424] flex items-center justify-between"
        >
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-[9px] font-bold text-[#7A8272]">{c.code}</span>
              <strong className="text-[#1E281C] dark:text-[#ECE9DD]">{c.title}</strong>
            </div>
            <p className="text-[10px] text-[#7B8573] dark:text-[#9DA694] mt-0.5">
              {t("adminPrograms.courseRowMeta", {
                semester: formatNumber(c.semester, language),
                credits: formatNumber(c.credits, language),
              })}
            </p>
          </div>
          <GraduationCap className="w-4 h-4 text-[#556B3A] shrink-0" />
        </div>
      ))}
    </div>
  );
}
