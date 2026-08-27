"use client";

import React from "react";
import { QuestionType, QUESTION_TYPES } from "./types";
import { useI18n, TranslationKey } from "@/i18n";

const QUESTION_TYPE_LABEL_KEYS: Record<QuestionType, TranslationKey> = {
  "Multiple Choice": "quizzes.questionTypeMultipleChoice",
  "True/False": "quizzes.questionTypeTrueFalse",
  Essay: "quizzes.questionTypeEssay",
  "Short Answer": "quizzes.questionTypeShortAnswer",
  "Audio Question": "quizzes.questionTypeAudio",
  "Oral Examination": "quizzes.questionTypeOral",
};

interface QuestionTypeTabsProps {
  selectedType: QuestionType;
  onSelectType: (type: QuestionType) => void;
}

export function QuestionTypeTabs({ selectedType, onSelectType }: QuestionTypeTabsProps) {
  const { t } = useI18n();
  return (
    <div>
      <label className="block text-xs font-bold text-[#38452E] mb-2">
        {t("quizzes.questionTypeLabel")}
      </label>
      <div className="flex flex-wrap gap-2">
        {QUESTION_TYPES.map((type) => {
          const isActive = selectedType === type;
          return (
            <button
              key={type}
              type="button"
              onClick={() => onSelectType(type)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                isActive
                  ? "bg-[#E4ECD8] text-[#30402C] border-[#567440] shadow-xs"
                  : "bg-white text-[#565950] border-[#E2E4D9] hover:bg-[#F6F7F0]"
              }`}
            >
              {t(QUESTION_TYPE_LABEL_KEYS[type])}
            </button>
          );
        })}
      </div>
    </div>
  );
}
