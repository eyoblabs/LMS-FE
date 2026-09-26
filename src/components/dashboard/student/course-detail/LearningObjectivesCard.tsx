"use client";

import React from "react";
import { useI18n } from "@/i18n";

export function LearningObjectivesCard({ objectives }: { objectives: string[] }) {
  const { t } = useI18n();

  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-[#1C2218] border border-[#E7E5DB] dark:border-[#2C3425] shadow-2xs space-y-4 min-h-[220px]">
      <div>
        <span className="text-[10px] font-bold tracking-wider uppercase text-[#888F80] dark:text-[#9EA596]">
          {t("studentCourseDetail.objectivesEyebrow")}
        </span>
        <h2 className="text-base font-bold text-[#1B2117] dark:text-[#EAEFE6] mt-0.5">
          {t("studentCourseDetail.objectivesTitle")}
        </h2>
      </div>

      <ul className="space-y-2 text-xs text-[#6E7566] dark:text-[#A3AA9A] list-disc list-inside leading-relaxed">
        {objectives.map((obj, i) => (
          <li key={i}>{obj}</li>
        ))}
      </ul>
    </div>
  );
}
