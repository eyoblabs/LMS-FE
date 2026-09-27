"use client";

import React, { useState } from "react";
import { CurriculumModule, CurriculumStatus } from "@/types/admin/academics";
import { useI18n } from "@/i18n";
import { CurriculumFormHeader } from "./CurriculumFormHeader";
import { CurriculumFormGeneralFields } from "./CurriculumFormGeneralFields";
import { CurriculumFormAcademicFields } from "./CurriculumFormAcademicFields";

export interface CurriculumFormValues {
  code: string;
  title: string;
  titleAmharic: string;
  programId: string;
  academicYear: number;
  semester: number;
  credits: number;
  lectureHours: number;
  practicalHours: number;
  passingScore: number;
  totalLessons: number;
  competenciesStr: string;
  prerequisitesStr: string;
  assessmentMethod: string;
  status: CurriculumStatus;
  description: string;
}

interface CurriculumFormModalProps {
  module: CurriculumModule | null;
  programsList: { id: string; name: string }[];
  onSave: (data: Omit<CurriculumModule, "id" | "updatedAt">) => void;
  onCancel: () => void;
}

export function CurriculumFormModal({
  module,
  programsList,
  onSave,
  onCancel,
}: CurriculumFormModalProps) {
  const { t } = useI18n();

  const [values, setValues] = useState<CurriculumFormValues>({
    code: module?.code || "",
    title: module?.title || "",
    titleAmharic: module?.titleAmharic || "",
    programId: module?.programId || programsList[0]?.id || "prog-zema",
    academicYear: module?.academicYear || 1,
    semester: module?.semester || 1,
    credits: module?.credits || 4,
    lectureHours: module?.lectureHours || 32,
    practicalHours: module?.practicalHours || 32,
    passingScore: module?.passingScore || 75,
    totalLessons: module?.totalLessons || 20,
    competenciesStr: module?.competencies?.join(", ") || "",
    prerequisitesStr: module?.prerequisites?.join(", ") || "",
    assessmentMethod: module?.assessmentMethod || "Oral Chanting Exam + Written Assessment",
    status: module?.status || "Active",
    description: module?.description || "",
  });

  const handleChange = <K extends keyof CurriculumFormValues>(
    field: K,
    value: CurriculumFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!values.title.trim() || !values.code.trim()) return;

    const selectedProg = programsList.find((p) => p.id === values.programId);
    const programName = selectedProg?.name || "Traditional Liturgical Track";

    onSave({
      code: values.code.trim(),
      title: values.title.trim(),
      titleAmharic: values.titleAmharic.trim(),
      programId: values.programId,
      programName,
      academicYear: values.academicYear,
      semester: values.semester,
      credits: values.credits,
      lectureHours: values.lectureHours,
      practicalHours: values.practicalHours,
      passingScore: values.passingScore,
      totalLessons: values.totalLessons,
      competencies: values.competenciesStr.split(",").map((c) => c.trim()).filter(Boolean),
      prerequisites: values.prerequisitesStr.split(",").map((p) => p.trim()).filter(Boolean),
      assessmentMethod: values.assessmentMethod,
      status: values.status,
      description: values.description.trim(),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center font-manrope" onClick={onCancel}>
      <div className="absolute inset-0 bg-black/30 backdrop-blur-md" />
      <div
        className="relative w-full max-w-2xl max-h-[90vh] bg-white dark:bg-[#182016] rounded-2xl shadow-2xl flex flex-col border border-[#EFEEE7] dark:border-[#2C3826] m-4"
        onClick={(e) => e.stopPropagation()}
      >
        <CurriculumFormHeader isEditing={Boolean(module)} onCancel={onCancel} />

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 space-y-4 text-xs">
          <CurriculumFormGeneralFields
            values={values}
            programsList={programsList}
            onChange={handleChange}
          />

          <CurriculumFormAcademicFields
            values={values}
            onChange={handleChange}
          />

          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[#EFEEE7] dark:border-[#2C3826]">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 bg-white dark:bg-[#1E271B] border border-[#E0DED4] dark:border-[#2A3424] text-[#292907] dark:text-[#ECE9DD] rounded-xl font-semibold hover:bg-black/5 transition-colors cursor-pointer"
            >
              {t("adminCommon.cancel")}
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-[#283C25] hover:bg-[#1E2E1B] text-white rounded-xl font-bold transition-colors cursor-pointer shadow-xs"
            >
              {module ? t("adminCurriculum.saveChanges") : t("adminCurriculum.createModule")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
