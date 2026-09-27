"use client";

import React from "react";
import { useI18n } from "@/i18n";
import { CurriculumFormValues } from "./CurriculumFormModal";

interface CurriculumFormAcademicFieldsProps {
  values: CurriculumFormValues;
  onChange: <K extends keyof CurriculumFormValues>(field: K, value: CurriculumFormValues[K]) => void;
}

export function CurriculumFormAcademicFields({
  values,
  onChange,
}: CurriculumFormAcademicFieldsProps) {
  const { t } = useI18n();

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div>
          <label className="block font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
            {t("adminCurriculum.labelAcademicYear")}
          </label>
          <input
            type="number"
            min={1}
            max={6}
            value={values.academicYear}
            onChange={(e) => onChange("academicYear", Number(e.target.value))}
            className="w-full px-3 py-2 bg-[#FAF9F5] dark:bg-[#1C2419] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden"
          />
        </div>
        <div>
          <label className="block font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
            {t("adminCurriculum.labelSemester")}
          </label>
          <input
            type="number"
            min={1}
            max={4}
            value={values.semester}
            onChange={(e) => onChange("semester", Number(e.target.value))}
            className="w-full px-3 py-2 bg-[#FAF9F5] dark:bg-[#1C2419] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden"
          />
        </div>
        <div>
          <label className="block font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
            {t("adminCurriculum.labelCredits")}
          </label>
          <input
            type="number"
            min={1}
            max={12}
            value={values.credits}
            onChange={(e) => onChange("credits", Number(e.target.value))}
            className="w-full px-3 py-2 bg-[#FAF9F5] dark:bg-[#1C2419] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden"
          />
        </div>
        <div>
          <label className="block font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
            {t("adminCurriculum.labelTotalLessons")}
          </label>
          <input
            type="number"
            min={1}
            max={100}
            value={values.totalLessons}
            onChange={(e) => onChange("totalLessons", Number(e.target.value))}
            className="w-full px-3 py-2 bg-[#FAF9F5] dark:bg-[#1C2419] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="block font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
            {t("adminCurriculum.labelLectureHours")}
          </label>
          <input
            type="number"
            min={0}
            value={values.lectureHours}
            onChange={(e) => onChange("lectureHours", Number(e.target.value))}
            className="w-full px-3 py-2 bg-[#FAF9F5] dark:bg-[#1C2419] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden"
          />
        </div>
        <div>
          <label className="block font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
            {t("adminCurriculum.labelPracticalHours")}
          </label>
          <input
            type="number"
            min={0}
            value={values.practicalHours}
            onChange={(e) => onChange("practicalHours", Number(e.target.value))}
            className="w-full px-3 py-2 bg-[#FAF9F5] dark:bg-[#1C2419] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden"
          />
        </div>
        <div>
          <label className="block font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
            {t("adminCurriculum.labelPassMark")}
          </label>
          <input
            type="number"
            min={50}
            max={100}
            value={values.passingScore}
            onChange={(e) => onChange("passingScore", Number(e.target.value))}
            className="w-full px-3 py-2 bg-[#FAF9F5] dark:bg-[#1C2419] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label className="block font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
            {t("adminCurriculum.labelCompetencies")}
          </label>
          <input
            type="text"
            value={values.competenciesStr}
            onChange={(e) => onChange("competenciesStr", e.target.value)}
            placeholder={t("adminCurriculum.phCompetencies")}
            className="w-full px-3 py-2 bg-[#FAF9F5] dark:bg-[#1C2419] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden"
          />
        </div>
        <div>
          <label className="block font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
            {t("adminCurriculum.labelAssessmentMethod")}
          </label>
          <input
            type="text"
            value={values.assessmentMethod}
            onChange={(e) => onChange("assessmentMethod", e.target.value)}
            placeholder={t("adminCurriculum.phAssessmentMethod")}
            className="w-full px-3 py-2 bg-[#FAF9F5] dark:bg-[#1C2419] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden"
          />
        </div>
      </div>
    </>
  );
}
