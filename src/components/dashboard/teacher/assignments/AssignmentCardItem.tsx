"use client";

import React from "react";
import { useI18n } from "@/i18n";
import { TeacherAssignment } from "@/types/teacher";

export interface AssignmentCardData {
  id: string;
  title: string;
  courseTitle: string;
  dueText: string;
  submittedCount: number;
  totalStudents: number;
  status: "Active" | "Past Due" | "Draft";
  raw: TeacherAssignment;
}

interface AssignmentCardItemProps {
  card: AssignmentCardData;
  onOpenGrading: (raw: TeacherAssignment) => void;
}

export function AssignmentCardItem({ card, onOpenGrading }: AssignmentCardItemProps) {
  const { t } = useI18n();
  return (
    <div className="bg-white border border-[#E8E6DC] rounded-2xl p-5 flex flex-col justify-between space-y-4 hover:border-[#D6DCBF] transition-all shadow-xs">
      <div>
        <div className="flex justify-between items-start gap-2 mb-1">
          <h3 className="font-bold text-sm font-bricolage text-[#292907] leading-snug">
            {card.title}
          </h3>
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold shrink-0 bg-[#E0ECD7] text-[#477337]">
            {card.status}
          </span>
        </div>
        <p className="text-xs text-[#77796E] font-medium mb-3">{card.courseTitle}</p>
        <div className="flex items-center justify-between text-xs text-[#565950]">
          <span>{card.dueText}</span>
          <span className="font-semibold">
            {t("assignments.submittedCount", { n: card.submittedCount, m: card.totalStudents })}
          </span>
        </div>
      </div>

      <div className="flex justify-end pt-3 border-t border-[#F2F1EA]">
        <button
          type="button"
          className="px-4 py-2 bg-white border border-[#D8D8CC] text-[#38452E] font-bold text-xs rounded-xl hover:bg-gray-50 transition-colors cursor-pointer"
          onClick={() => onOpenGrading(card.raw)}
        >
          {t("assignments.reviewCta")}
        </button>
      </div>
    </div>
  );
}
