"use client";

import React from "react";
import { AssessmentQuestion } from "@/types/student";

interface QuizQuestionCardProps {
  question: AssessmentQuestion;
  selectedOptionId?: string;
  onSelectOption: (optionId: string) => void;
}

export function QuizQuestionCard({
  question,
  selectedOptionId,
  onSelectOption,
}: QuizQuestionCardProps) {
  return (
    <div className="border border-[#E8E6DC] dark:border-[#2D3528] rounded-xl p-5 sm:p-6 bg-white dark:bg-[#1A2117] shadow-xs space-y-4">
      {/* Question Title */}
      <h3 className="text-base sm:text-lg font-bold text-[#1E231B] dark:text-[#F3F5EE] tracking-tight leading-snug">
        {question.number}. {question.text}
      </h3>

      {/* Options List */}
      <div className="space-y-2.5">
        {question.options.map((opt) => {
          const isSelected = selectedOptionId === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelectOption(opt.id)}
              className={`w-full text-left flex items-center gap-3.5 px-4 py-3 rounded-lg border transition-all ${
                isSelected
                  ? "border-[#283520] dark:border-[#85A376] bg-[#F2F5EE] dark:bg-[#20291C] ring-1 ring-[#283520] dark:ring-[#85A376]"
                  : "border-[#E8E6DC] dark:border-[#2D3528] bg-white dark:bg-[#1A2117] hover:border-[#B5B2A3] dark:hover:border-[#404D38]"
              }`}
            >
              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 transition-colors ${
                  isSelected
                    ? "bg-[#283520] dark:bg-[#85A376] text-white dark:text-[#121710]"
                    : "border border-[#D5D2C7] dark:border-[#384333] text-[#7A8272] dark:text-[#9EA894] bg-[#FAF9F5] dark:bg-[#161D13]"
                }`}
              >
                {opt.label}
              </span>
              <span className="text-xs sm:text-sm text-[#292907] dark:text-[#E8EBE3] leading-relaxed">
                {opt.text}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
