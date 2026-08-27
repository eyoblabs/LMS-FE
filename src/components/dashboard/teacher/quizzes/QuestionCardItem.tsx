"use client";

import React from "react";
import { Trash2, X, Mic } from "lucide-react";
import { QUESTION_TYPES, QuizQuestion } from "./types";
import { useI18n, TranslationKey } from "@/i18n";

const QUESTION_TYPE_LABEL_KEYS: Record<QuizQuestion["type"], TranslationKey> = {
  "Multiple Choice": "quizzes.questionTypeMultipleChoice",
  "True/False": "quizzes.questionTypeTrueFalse",
  Essay: "quizzes.questionTypeEssay",
  "Short Answer": "quizzes.questionTypeShortAnswer",
  "Audio Question": "quizzes.questionTypeAudio",
  "Oral Examination": "quizzes.questionTypeOral",
};

interface QuestionCardItemProps {
  question: QuizQuestion;
  index: number;
  totalQuestions: number;
  onRemove: () => void;
  onChangeType: (type: QuizQuestion["type"]) => void;
  onUpdatePrompt: (text: string) => void;
  onAddOption: () => void;
  onRemoveOption: (optIdx: number) => void;
  onUpdateOptionText: (optIdx: number, text: string) => void;
  onSelectCorrectOption: (optIdx: number) => void;
  onUpdateSampleAnswer: (text: string) => void;
}

export function QuestionCardItem({
  question,
  index,
  totalQuestions,
  onRemove,
  onChangeType,
  onUpdatePrompt,
  onAddOption,
  onRemoveOption,
  onUpdateOptionText,
  onSelectCorrectOption,
  onUpdateSampleAnswer,
}: QuestionCardItemProps) {
  const { t } = useI18n();
  return (
    <div className="bg-[#FAFAF6] border border-[#E8E6DC] rounded-2xl p-5 relative shadow-xs space-y-3">
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs font-bold text-[#38452E]">
          {t("quizzes.questionLabel", { n: index + 1 })}
        </span>
        <div className="flex items-center gap-2">
          {/* PER-QUESTION TYPE — switching re-renders the answer template */}
          <select
            value={question.type}
            onChange={(e) => onChangeType(e.target.value as QuizQuestion["type"])}
            aria-label={t("quizzes.typeForQuestionLabel", { n: index + 1 })}
            className="px-2 py-1 rounded-lg border border-[#C9D1B9] bg-white text-[11px] font-bold text-[#38452E] focus:outline-none focus:ring-2 focus:ring-[#30402C] cursor-pointer"
          >
            {QUESTION_TYPES.map((type) => (
              <option key={type} value={type}>
                {t(QUESTION_TYPE_LABEL_KEYS[type])}
              </option>
            ))}
          </select>
          {totalQuestions > 1 && (
            <button
              type="button"
              onClick={onRemove}
              className="text-gray-400 hover:text-red-600 transition-colors p-1 cursor-pointer"
              title={t("quizzes.removeQuestion")}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Question Input Prompt */}
      <input
        type="text"
        value={question.prompt}
        onChange={(e) => onUpdatePrompt(e.target.value)}
        placeholder={t("quizzes.promptPlaceholder")}
        className="w-full px-3.5 py-2.5 border border-[#C9D1B9] rounded-xl text-xs bg-white focus:outline-none focus:ring-2 focus:ring-[#30402C] placeholder-[#A1A397]"
      />

      {/* Multiple Choice Options */}
      {question.type === "Multiple Choice" && (
        <div className="space-y-2 pt-1">
          {question.options.map((opt, optIdx) => (
            <div key={opt.id} className="flex items-center gap-2.5">
              <input
                type="radio"
                name={`correct-opt-${question.id}`}
                checked={opt.isCorrect}
                onChange={() => onSelectCorrectOption(optIdx)}
                className="w-4 h-4 accent-[#30402C] cursor-pointer"
              />
              <input
                type="text"
                value={opt.text}
                onChange={(e) => onUpdateOptionText(optIdx, e.target.value)}
                placeholder={t("quizzes.optionLabel", { n: optIdx + 1 })}
                className="w-full px-3.5 py-2 border border-[#C9D1B9] rounded-xl text-xs bg-white focus:outline-none focus:ring-2 focus:ring-[#30402C]"
              />
              {question.options.length > 2 && (
                <button
                  type="button"
                  onClick={() => onRemoveOption(optIdx)}
                  className="text-gray-400 hover:text-red-600 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={onAddOption}
            className="text-xs font-bold text-[#30402C] hover:text-[#42563A] pt-1 block cursor-pointer"
          >
            + {t("quizzes.addOption")}
          </button>
        </div>
      )}

      {/* True/False Options */}
      {question.type === "True/False" && (
        <div className="flex gap-4 pt-1">
          {question.options.map((opt, optIdx) => (
            <label key={opt.id} className="flex items-center gap-2 text-xs font-bold text-[#38452E] cursor-pointer">
              <input
                type="radio"
                name={`tf-${question.id}`}
                checked={opt.isCorrect}
                onChange={() => onSelectCorrectOption(optIdx)}
                className="w-4 h-4 accent-[#30402C]"
              />
              {opt.text}
            </label>
          ))}
        </div>
      )}

      {/* Essay / Short Answer / Audio / Oral — sample answer & rubric */}
      {question.options.length === 0 && (
        <div className="pt-1 space-y-2">
          <textarea
            rows={2}
            value={question.sampleAnswer ?? ""}
            onChange={(e) => onUpdateSampleAnswer(e.target.value)}
            placeholder={t("quizzes.sampleAnswerPlaceholder")}
            className="w-full px-3 py-2 border border-[#C9D1B9] rounded-xl text-xs bg-white focus:outline-none focus:ring-2 focus:ring-[#30402C] resize-none"
          />
          {(question.type === "Audio Question" || question.type === "Oral Examination") && (
            <div className="border border-dashed border-[#A8B497] bg-[#F6F8EF] rounded-xl p-4 text-center">
              <Mic className="w-6 h-6 text-[#567440] mx-auto mb-1" />
              <span className="text-xs font-bold text-[#30402C] block">
                {t("quizzes.audioPromptEnabled")}
              </span>
              <small className="text-[10px] text-[#76786D]">
                {t("quizzes.audioPromptHint")}
              </small>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
