"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import { AcademicProgram } from "@/types/admin/academics";
import { useI18n } from "@/i18n";
import { ProgramFormFields, ProgramFormValues } from "./ProgramFormFields";

interface ProgramFormModalProps {
  program?: AcademicProgram | null;
  onSave: (prog: Omit<AcademicProgram, "id" | "createdAt" | "updatedAt">) => void;
  onCancel: () => void;
}

export function ProgramFormModal({ program, onSave, onCancel }: ProgramFormModalProps) {
  const { t } = useI18n();
  const [values, setValues] = useState<ProgramFormValues>({
    name: program?.name || "",
    nameAmharic: program?.nameAmharic || "",
    code: program?.code || "",
    type: program?.type || "long_term",
    duration: program?.duration || "3 Years",
    leadInstructor: program?.leadInstructor || "",
    status: program?.status || "Active",
    description: program?.description || "",
  });

  const setField = <K extends keyof ProgramFormValues>(key: K, val: ProgramFormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: val }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!values.name.trim()) return;
    onSave({
      name: values.name.trim(),
      nameAmharic: values.nameAmharic.trim(),
      code: values.code.trim() || `PROG-${Date.now().toString().slice(-4)}`,
      type: values.type,
      department: program?.department || "Ecclesiastical Arts & Liturgy",
      duration: values.duration,
      totalSemesters: values.duration.includes("4") ? 8 : values.duration.includes("3") ? 6 : 4,
      totalCredits: values.duration.includes("4") ? 96 : values.duration.includes("3") ? 72 : 48,
      enrolledStudents: program?.enrolledStudents || 0,
      courseCount: program?.courseCount || 0,
      courses: program?.courses || [],
      leadInstructor: values.leadInstructor.trim() || "Unassigned",
      status: values.status,
      description: values.description.trim(),
    });
  };

  return (
    <div className="fixed inset-0 z-99999 flex items-center justify-center font-manrope" onClick={onCancel}>
      <div className="absolute inset-0 bg-black/20 backdrop-blur-md" />
      <div
        className="relative w-full max-w-xl max-h-[90vh] bg-white dark:bg-[#182016] rounded-2xl shadow-2xl flex flex-col border border-[#EFEEE7] dark:border-[#2C3826] m-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#EFEEE7] dark:border-[#2A3424] flex items-center justify-between shrink-0">
          <h3 className="text-sm font-bold font-bricolage text-[#292907] dark:text-[#ECE9DD]">
            {program ? t("adminPrograms.formEditTitle") : t("adminPrograms.formAddTitle")}
          </h3>
          <button
            type="button"
            onClick={onCancel}
            className="w-7 h-7 rounded-full flex items-center justify-center text-gray-400 hover:text-[#292907] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-4">
          <ProgramFormFields values={values} setField={setField} />

          <div className="pt-3 border-t border-[#EFEEE7] dark:border-[#2A3424] flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 rounded-xl text-xs font-semibold border border-[#E0DED4] dark:border-[#2D3A27] text-[#292907] dark:text-[#ECE9DD] hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
            >
              {t("adminCommon.cancel")}
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl text-xs font-bold bg-[#283C25] hover:bg-[#1E2E1B] text-white transition-colors cursor-pointer shadow-xs"
            >
              {program ? t("adminPrograms.saveChanges") : t("adminPrograms.createProgram")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
