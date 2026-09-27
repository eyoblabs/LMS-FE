"use client";

import React from "react";
import { CheckCircle, FileText } from "lucide-react";
import { CurriculumModule } from "@/types/admin/academics";
import { useI18n } from "@/i18n";

interface CurriculumDetailDrawerSectionsProps {
  module: CurriculumModule;
}

export function CurriculumDetailDrawerSections({ module }: CurriculumDetailDrawerSectionsProps) {
  const { t } = useI18n();

  return (
    <>
      {/* Description */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694] mb-2">
          {t("adminCurriculum.secDescription")}
        </h4>
        <p className="text-xs text-[#292907] dark:text-[#ECE9DD] leading-relaxed bg-[#FAF9F5] dark:bg-[#1E271B] p-3.5 rounded-xl border border-[#EFEEE7] dark:border-[#2A3424]">
          {module.description}
        </p>
      </div>

      {/* Competencies */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694] mb-2 flex items-center gap-1.5">
          <CheckCircle className="w-3.5 h-3.5 text-[#2C5228] dark:text-[#A9DEA5]" />
          {t("adminCurriculum.secCompetencies")}
        </h4>
        <div className="space-y-1.5">
          {module.competencies.map((comp, idx) => (
            <div
              key={idx}
              className="p-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1E271B] border border-[#EFEEE7] dark:border-[#2A3424] flex items-center gap-2 text-xs text-[#292907] dark:text-[#ECE9DD]"
            >
              <span className="w-5 h-5 rounded-full bg-[#EAF1E7] dark:bg-[#1E2C1C] text-[#2C5228] dark:text-[#A9DEA5] text-[10px] font-bold flex items-center justify-center shrink-0">
                {idx + 1}
              </span>
              <span className="font-medium">{comp}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Assessment Rubric */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694] mb-2 flex items-center gap-1.5">
          <FileText className="w-3.5 h-3.5 text-[#D9A441]" />
          {t("adminCurriculum.secAssessment")}
        </h4>
        <div className="p-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1E271B] border border-[#EFEEE7] dark:border-[#2A3424] space-y-2 text-xs">
          <div className="flex justify-between items-center">
            <span className="text-[#7B8573] dark:text-[#9DA694]">
              {t("adminCurriculum.evaluationMethod")}
            </span>
            <span className="font-semibold text-[#1E281C] dark:text-[#ECE9DD]">
              {module.assessmentMethod}
            </span>
          </div>
          <div className="flex justify-between items-center pt-2 border-t border-[#F0EFEA] dark:border-[#2A3424]">
            <span className="text-[#7B8573] dark:text-[#9DA694]">
              {t("adminCurriculum.minPassingGrade")}
            </span>
            <span className="px-2 py-0.5 rounded-md bg-[#FFF8EB] dark:bg-[#2C2417] text-[#D9A441] font-bold">
              {module.passingScore}%
            </span>
          </div>
        </div>
      </div>

      {/* Prerequisites */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694] mb-2">
          {t("adminCurriculum.secPrerequisites")}
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {module.prerequisites.length > 0 ? (
            module.prerequisites.map((pre, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#F2F0E6] dark:bg-[#222B1E] text-[#555C4D] dark:text-[#C5CCBE]"
              >
                {pre}
              </span>
            ))
          ) : (
            <span className="text-xs text-[#7B8573]">
              {t("adminCurriculum.noPrerequisites")}
            </span>
          )}
        </div>
      </div>
    </>
  );
}
