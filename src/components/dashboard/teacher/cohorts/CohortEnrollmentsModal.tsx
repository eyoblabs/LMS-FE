"use client";

import React from "react";
import { X } from "lucide-react";
import { ModalPortal } from "@/components/ui/modal";
import { Cohort, CohortEnrollment } from "@/types/teacher";
import { useI18n } from "@/i18n";

interface CohortEnrollmentsModalProps {
  cohort: Cohort;
  enrollments: CohortEnrollment[];
  onClose: () => void;
}

export function CohortEnrollmentsModal({
  cohort,
  enrollments,
  onClose,
}: CohortEnrollmentsModalProps) {
  const { t } = useI18n();
  return (
    <ModalPortal onClose={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <span className="text-[10px] font-bold tracking-wider text-[#66705B] uppercase block">
              {t("cohorts.enrollmentsEyebrow")}
            </span>
            <h2 className="text-lg font-bold font-bricolage text-[#292907]">{cohort.name}</h2>
          </div>
          <button
            type="button"
            className="text-gray-400 hover:text-gray-600"
            onClick={onClose}
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="space-y-2 max-h-[60vh] overflow-y-auto">
          {enrollments.length === 0 && (
            <p className="text-xs text-[#77796E] py-6 text-center bg-[#FAF9F3] rounded-lg">
              {t("cohorts.noStudentsEnrolled")}
            </p>
          )}
          {enrollments.map((e) => (
            <div
              key={e.id}
              className="flex items-center justify-between bg-[#FAF9F3] border border-[#E8E6DC] rounded-lg px-3 py-2.5"
            >
              <div>
                <b className="text-xs text-[#292907] block">{e.studentEmail || t("cohorts.fallbackStudent")}</b>
                <span className="text-[10px] text-[#A1A397]">
                  {e.enrolledAt ? new Date(e.enrolledAt).toLocaleDateString() : t("cohorts.enrolledOn")}
                </span>
              </div>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  e.isActive ? "bg-[#E0ECD7] text-[#477337]" : "bg-[#EBEAE4] text-[#6C6C64]"
                }`}
              >
                {e.isActive ? t("cohorts.statusActive") : t("cohorts.statusInactive")}
              </span>
            </div>
          ))}
        </div>
      </div>
    </ModalPortal>
  );
}
