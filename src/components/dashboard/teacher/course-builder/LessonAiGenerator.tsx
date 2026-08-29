"use client";

import React, { useState } from "react";
import { Sparkles, Loader2, ScrollText, Volume2, FileCheck2, PackagePlus } from "lucide-react";
import { toast } from "sonner";
import { useI18n } from "@/i18n";
import { useTeacherAiLessonStore, useTeacherAiCoursePackStore } from "@/stores/teacher";
import { ManuscriptAnalyzerModal } from "../ai/ManuscriptAnalyzerModal";
import { CoursePackQuizView } from "./ai/CoursePackQuizView";
import { CoursePackAssignmentView } from "./ai/CoursePackAssignmentView";
import { LessonAudioPlayer } from "./ai/LessonAudioPlayer";

interface LessonAiGeneratorProps {
  lessonId: string;
  lessonTitle: string;
  onInsertContent?: (content: { objective?: string; body?: string; geez?: string; amharic?: string; english?: string }) => void;
}

type LanguageTab = "contentEnglish" | "contentAmharic" | "contentGeez";

export function LessonAiGenerator({ lessonId, lessonTitle, onInsertContent }: LessonAiGeneratorProps) {
  const { t } = useI18n();
  const { generateLesson, isGenerating: isGenLesson, result: lessonRes } = useTeacherAiLessonStore();
  const { generateCoursePack, isGenerating: isGenPack, result: packRes, synthesizingAudio, lessonAudioUrl, synthesizeAudio } = useTeacherAiCoursePackStore();

  const [topic, setTopic] = useState("");
  const [langTab, setLangTab] = useState<LanguageTab>("contentAmharic");
  const [showManuscript, setShowManuscript] = useState(false);
  const [activePackTab, setActivePackTab] = useState<"lesson" | "quizzes" | "assignments">("lesson");

  const activeRes = packRes?.lesson || lessonRes;
  const isBusy = isGenLesson || isGenPack;

  const handleSynthesize = async () => {
    const text = activeRes?.contentAmharic || activeRes?.contentGeez || activeRes?.contentEnglish || topic;
    if (text) await synthesizeAudio(lessonId, text, langTab === "contentGeez" ? "gez" : "am");
  };

  const handleInsert = () => {
    if (!activeRes) return;
    const body = langTab === "contentAmharic" ? activeRes.contentAmharic : langTab === "contentGeez" ? activeRes.contentGeez : activeRes.contentEnglish;
    onInsertContent?.({ objective: activeRes.objective, body, amharic: activeRes.contentAmharic, geez: activeRes.contentGeez, english: activeRes.contentEnglish });
    toast.success("Inserted into lesson editor!");
  };

  return (
    <div className="rounded-2xl border border-[#E3E2D6] bg-white p-4 space-y-4 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F0EFEA] pb-2.5">
        <span className="text-[11px] font-bold text-[#30402C] uppercase flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#D9A441]" />
          AI Theological Material Suite
        </span>
        <button
          type="button"
          onClick={() => setShowManuscript(true)}
          className="px-2.5 py-1 bg-[#FAF8F5] border border-[#D4CEB8] text-[#30402C] hover:bg-[#F4F6ED] rounded-lg text-xs font-bold transition-colors flex items-center gap-1 cursor-pointer"
        >
          <ScrollText className="w-3.5 h-3.5 text-[#9E6E16]" />
          Scan Birana (ብራና)
        </button>
      </div>

      <div className="space-y-2">
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder={lessonTitle || t("courseBuilder.aiTopicPlaceholder")}
          className="w-full px-3 py-2 border border-[#C9D1B9] rounded-xl text-xs bg-[#FCFCFA] focus:outline-none focus:ring-2 focus:ring-[#30402C]"
        />
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => topic.trim() && generateLesson(lessonId, topic.trim())}
            disabled={isBusy || !topic.trim()}
            className="px-3 py-1.5 bg-[#30402C] text-white rounded-xl text-xs font-bold hover:bg-[#42563A] disabled:opacity-50 flex items-center gap-1 cursor-pointer"
          >
            {isGenLesson ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5 text-[#D9A441]" />}
            Draft Lesson
          </button>
          <button
            type="button"
            onClick={() => topic.trim() && generateCoursePack(lessonId, topic.trim())}
            disabled={isBusy || !topic.trim()}
            className="px-3 py-1.5 bg-[#D9A441] text-[#292907] rounded-xl text-xs font-bold hover:bg-[#E2B35B] disabled:opacity-50 flex items-center gap-1 cursor-pointer"
          >
            {isGenPack ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <PackagePlus className="w-3.5 h-3.5" />}
            1-Click Pack (Lesson + 5 Quizzes + Tasks)
          </button>
        </div>
      </div>

      {packRes && (
        <div className="flex gap-2 border-b border-[#E8E6DC] pt-1">
          {(["lesson", "quizzes", "assignments"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActivePackTab(tab)}
              className={`px-2.5 py-1 text-xs font-bold border-b-2 capitalize transition-colors cursor-pointer ${
                activePackTab === tab ? "border-[#30402C] text-[#30402C]" : "border-transparent text-[#77796E]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      )}

      {activeRes && activePackTab === "lesson" && (
        <div className="space-y-3 pt-1">
          <div className="flex items-center justify-between">
            <div className="flex gap-1">
              {(["contentAmharic", "contentGeez", "contentEnglish"] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setLangTab(k)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold ${langTab === k ? "bg-[#30402C] text-white" : "bg-[#F4F6ED] text-[#30402C]"}`}
                >
                  {k === "contentAmharic" ? "አማርኛ" : k === "contentGeez" ? "ግዕዝ" : "English"}
                </button>
              ))}
            </div>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={handleSynthesize}
                disabled={synthesizingAudio}
                className="px-2.5 py-1 bg-[#F4F6ED] text-[#30402C] rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                {synthesizingAudio ? <Loader2 className="w-3 h-3 animate-spin" /> : <Volume2 className="w-3 h-3 text-[#57743F]" />}
                Voice
              </button>
              {onInsertContent && (
                <button
                  type="button"
                  onClick={handleInsert}
                  className="px-2.5 py-1 bg-[#30402C] text-white rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <FileCheck2 className="w-3 h-3 text-[#D9A441]" /> Insert
                </button>
              )}
            </div>
          </div>

          {lessonAudioUrl && <LessonAudioPlayer audioUrl={lessonAudioUrl} />}

          <div className="rounded-xl border border-[#E8E6DC] bg-[#FCFCFA] p-3 text-xs leading-relaxed text-[#38452E] whitespace-pre-wrap">
            {activeRes[langTab] || "—"}
          </div>
        </div>
      )}

      {packRes?.quiz && activePackTab === "quizzes" && <CoursePackQuizView quiz={packRes.quiz} />}
      {packRes?.assignments && activePackTab === "assignments" && <CoursePackAssignmentView assignments={packRes.assignments} />}

      <ManuscriptAnalyzerModal
        isOpen={showManuscript}
        onClose={() => setShowManuscript(false)}
        onApplyToLesson={(d) => onInsertContent?.({ geez: d.geez, amharic: d.amharic, english: d.english, body: `[ግዕዝ]\n${d.geez}\n\n[አማርኛ]\n${d.amharic}\n\n[አንድምታ]\n${d.commentary}` })}
      />
    </div>
  );
}
