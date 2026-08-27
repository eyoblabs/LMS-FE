"use client";

import React from "react";
import { QuizCard } from "./types";
import { useI18n } from "@/i18n";

interface QuizCardItemProps {
  quiz: QuizCard;
  onManage: (id: string) => void;
}

export function QuizCardItem({ quiz, onManage }: QuizCardItemProps) {
  const { t } = useI18n();
  const statusLabel =
    quiz.status === "Published"
      ? t("quizzes.statusPublished")
      : t("lifecycle.draft");
  return (
    <div className="bg-white border border-[#E8E6DC] rounded-2xl p-5 flex flex-col justify-between space-y-4 hover:border-[#D6DCBF] transition-all shadow-xs">
      <div>
        <div className="flex justify-between items-start gap-2 mb-2">
          <h3 className="font-bold text-sm font-bricolage text-[#292907] leading-snug">
            {quiz.title}
          </h3>
          <span
            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
              quiz.status === "Published"
                ? "bg-[#E0ECD7] text-[#477337]"
                : "bg-[#EBEAE4] text-[#6C6C64]"
            }`}
          >
            {statusLabel}
          </span>
        </div>
        <p className="text-xs text-[#77796E] font-medium">{quiz.subtitle}</p>
      </div>
      <div className="flex justify-between items-center pt-3 border-t border-[#F2F1EA] text-xs">
        <span className="text-[#77796E] font-semibold">{quiz.attemptsText}</span>
        <button
          type="button"
          className="px-3 py-1.5 bg-white border border-[#D8D8CC] text-[#38452E] font-bold rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
          onClick={() => onManage(quiz.id)}
        >
          {t("quizzes.manage")}
        </button>
      </div>
    </div>
  );
}
