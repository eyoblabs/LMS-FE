"use client";

import React, { useState } from "react";
import { Sparkles, Loader2, BookOpen, MessageSquareQuote } from "lucide-react";
import { useI18n } from "@/i18n";
import { TranslationKey } from "@/i18n/types";
import { useTeacherAiLessonStore } from "@/stores/teacher";
import { AiScriptureRef } from "@/types/teacher";

interface LessonAiGeneratorProps {
  lessonId: string;
  lessonTitle: string;
}

type LanguageTab = "contentEnglish" | "contentAmharic" | "contentGeez";

const LANGUAGE_KEYS: Record<LanguageTab, { label: TranslationKey }> = {
  contentEnglish: { label: "courseBuilder.aiContentEnglish" },
  contentAmharic: { label: "courseBuilder.aiContentAmharic" },
  contentGeez: { label: "courseBuilder.aiContentGeez" },
};

export function LessonAiGenerator({ lessonId, lessonTitle }: LessonAiGeneratorProps) {
  const { t } = useI18n();
  const { generateLesson, isGenerating, result } = useTeacherAiLessonStore();
  const [topic, setTopic] = useState("");
  const [languageTab, setLanguageTab] = useState<LanguageTab>("contentEnglish");

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    await generateLesson(lessonId, topic.trim());
  };

  const hasContent = !!result && !!(
    result.objective ||
    result.contentEnglish ||
    result.contentAmharic ||
    result.contentGeez
  );

  const renderScriptureRefs = (refs: AiScriptureRef[]) =>
    refs.length ? (
      <ul className="space-y-2">
        {refs.map((r, i) => (
          <li key={i} className="border border-[#E8E6DC] rounded-xl p-3 bg-[#FCFCFA]">
            <span className="text-[10px] font-bold text-[#D9A441] uppercase tracking-wider">
              {r.reference}
            </span>
            {r.text && <p className="mt-1 text-xs text-[#38452E]">{r.text}</p>}
          </li>
        ))}
      </ul>
    ) : (
      <p className="text-xs text-[#77796E]">—</p>
    );

  return (
    <div className="rounded-xl border border-[#E3E2D6] bg-white p-4 space-y-4">
      <span className="text-[10px] font-bold text-[#30402C] uppercase tracking-wider flex items-center gap-1.5">
        <Sparkles className="w-3.5 h-3.5 text-[#D9A441]" />
        {t("courseBuilder.aiGenerateLesson")}
      </span>

      <div className="flex gap-2">
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder={lessonTitle || t("courseBuilder.aiTopicPlaceholder")}
          className="flex-1 px-3.5 py-2.5 border border-[#C9D1B9] rounded-xl text-xs bg-[#FCFCFA] focus:outline-none focus:ring-2 focus:ring-[#30402C]"
        />
        <button
          type="button"
          onClick={handleGenerate}
          disabled={isGenerating || !topic.trim()}
          className="px-4 py-2 bg-[#30402C] text-white rounded-xl text-xs font-bold hover:bg-[#42563A] transition-colors disabled:opacity-50 flex items-center gap-1.5 cursor-pointer shrink-0"
        >
          {isGenerating ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Sparkles className="w-3.5 h-3.5" />
          )}
          {isGenerating ? t("courseBuilder.aiGenerating") : t("courseBuilder.aiGenerate")}
        </button>
      </div>

      {!hasContent && !isGenerating && (
        <p className="text-xs text-[#77796E]">{t("courseBuilder.aiNoContent")}</p>
      )}

      {hasContent && (
        <div className="space-y-4">
          {result!.objective && (
            <div>
              <span className="text-[10px] font-bold text-[#66705B] uppercase tracking-wider">
                {t("courseBuilder.aiObjective")}
              </span>
              <p className="mt-1 text-xs text-[#38452E]">{result!.objective}</p>
            </div>
          )}

          <div>
            <div className="flex gap-1.5 mb-2">
              {(Object.keys(LANGUAGE_KEYS) as LanguageTab[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setLanguageTab(key)}
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                    languageTab === key
                      ? "bg-[#30402C] text-white"
                      : "bg-[#F4F6ED] text-[#30402C] hover:bg-[#E4ECD8]"
                  }`}
                >
                  {t(LANGUAGE_KEYS[key].label)}
                </button>
              ))}
            </div>
            <div className="rounded-xl border border-[#E8E6DC] bg-[#FCFCFA] p-4 whitespace-pre-wrap text-xs leading-relaxed text-[#38452E]">
              {result![languageTab] || <span className="text-[#77796E]">—</span>}
            </div>
          </div>

          <div>
            <span className="text-[10px] font-bold text-[#66705B] uppercase tracking-wider flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-[#57743F]" />
              {t("courseBuilder.aiScriptureRefs")}
            </span>
            <div className="mt-1.5">{renderScriptureRefs(result!.scriptureRefs)}</div>
          </div>

          <div>
            <span className="text-[10px] font-bold text-[#66705B] uppercase tracking-wider flex items-center gap-1.5">
              <MessageSquareQuote className="w-3.5 h-3.5 text-[#57743F]" />
              {t("courseBuilder.aiDiscussionQuestions")}
            </span>
            {result!.discussionQuestions.length ? (
              <ul className="mt-1.5 space-y-1.5">
                {result!.discussionQuestions.map((q, i) => (
                  <li key={i} className="text-xs text-[#38452E]">
                    {i + 1}. {q}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-1.5 text-xs text-[#77796E]">—</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
