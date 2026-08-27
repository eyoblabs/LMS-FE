"use client";

import React, { useState } from "react";
import { X, Loader2 } from "lucide-react";
import { ModalPortal } from "@/components/ui/modal";
import { Course, Student } from "@/types/teacher";
import { useI18n } from "@/i18n";

interface GenerateCertificateModalProps {
  students: Student[];
  courses: Course[];
  isGenerating: boolean;
  onClose: () => void;
  onSubmit: (studentId: string, courseId: string) => Promise<void>;
}

export function GenerateCertificateModal({
  students,
  courses,
  isGenerating,
  onClose,
  onSubmit,
}: GenerateCertificateModalProps) {
  const [studentId, setStudentId] = useState("");
  const [courseId, setCourseId] = useState("");
  const { t } = useI18n();

  const handleGenerate = async () => {
    if (!studentId || !courseId) return;
    await onSubmit(studentId, courseId);
  };

  return (
    <ModalPortal onClose={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 max-h-[85vh] overflow-y-auto">
        <div className="flex items-start justify-between mb-4">
          <div>
            <span className="text-[10px] font-bold tracking-wider text-[#66705B] uppercase block">
              {t("certificates.generateEyebrow")}
            </span>
            <h2 className="text-lg font-bold font-bricolage text-[#292907]">{t("certificates.generateTitle")}</h2>
          </div>
          <button
            type="button"
            className="text-gray-400 hover:text-gray-600 cursor-pointer"
            onClick={onClose}
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#38452E] mb-1.5">{t("certificates.studentLabel")}</label>
            <select
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              className="w-full px-3 py-2.5 border border-[#E8E6DC] rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#5F8744]"
            >
              <option value="">{t("certificates.selectStudentPlaceholder")}</option>
              {students.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.firstName} {s.lastName} ({s.email})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-[#38452E] mb-1.5">{t("certificates.completedCourseLabel")}</label>
            <select
              value={courseId}
              onChange={(e) => setCourseId(e.target.value)}
              className="w-full px-3 py-2.5 border border-[#E8E6DC] rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#5F8744]"
            >
              <option value="">{t("certificates.selectCoursePlaceholder")}</option>
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              className="px-4 py-2 border border-[#D8D8CC] rounded-lg text-xs font-bold text-[#38452E] hover:bg-gray-50 transition-colors cursor-pointer"
              onClick={onClose}
            >
              {t("certificates.cancel")}
            </button>
            <button
              type="button"
              className="px-4 py-2 bg-[#30402C] text-white rounded-lg text-xs font-bold hover:bg-[#42563A] transition-colors disabled:opacity-50 flex items-center gap-1 cursor-pointer"
              disabled={isGenerating || !studentId || !courseId}
              onClick={handleGenerate}
            >
              {isGenerating && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              {t("certificates.generateButton")}
            </button>
          </div>
        </div>
      </div>
    </ModalPortal>
  );
}
