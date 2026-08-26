"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Sparkles, Loader2, AlertTriangle, CheckCircle2, ArrowRight, RotateCcw } from "lucide-react";
import { useTeacherAiQuizStore, useTeacherCoursesStore, useTeacherUIStore } from "@/stores/teacher";

export function QuizGeneratorTab() {
  const router = useRouter();
  const setView = useTeacherUIStore((s) => s.setView);
  const { result, isGenerating, error, generateQuiz, clearResult } = useTeacherAiQuizStore();
  const { courses, lessons, fetchCourseDetail } = useTeacherCoursesStore();

  const [courseId, setCourseId] = useState("");
  const [lessonId, setLessonId] = useState("");
  const [topic, setTopic] = useState("");
  const [questionCount, setQuestionCount] = useState(5);

  const handleCourseChange = async (id: string) => {
    setCourseId(id);
    setLessonId("");
    if (id) await fetchCourseDetail(id);
  };

  const handleGenerate = () => {
    void generateQuiz(courseId, lessonId, topic.trim(), { questionCount });
  };

  const openMyQuizzes = () => {
    setView("quizzes");
    router.push("/dashboard/teacher/quizzes");
  };

  return (
    <div className="flex-1 overflow-y-auto bg-[#FCFBF7] min-h-0">
      <div className="px-4 py-3 border-b border-[#F2F1EA]">
        <b className="text-xs font-bricolage text-[#292907] block">Quiz generator</b>
        <span className="text-[10px] text-[#77796E]">
          AI drafts a multiple-choice quiz and saves it to My Quizzes as a draft.
        </span>
      </div>

      <div className="p-4 space-y-3">
        <div>
          <label className="block text-[11px] font-bold text-[#38452E] mb-1">Course</label>
          <select
            value={courseId}
            onChange={(e) => handleCourseChange(e.target.value)}
            className="w-full px-3 py-2 border border-[#E8E6DC] rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-[#5F8744] bg-white"
          >
            <option value="">Select a course</option>
            {courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-[11px] font-bold text-[#38452E] mb-1">Lesson</label>
          <select
            value={lessonId}
            onChange={(e) => setLessonId(e.target.value)}
            disabled={!courseId || lessons.length === 0}
            className="w-full px-3 py-2 border border-[#E8E6DC] rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-[#5F8744] bg-white disabled:opacity-50"
          >
            <option value="">
              {courseId && lessons.length === 0 ? "This course has no lessons yet" : "Select a lesson"}
            </option>
            {lessons.map((l) => (
              <option key={l.id} value={l.id}>
                {l.title}
              </option>
            ))}
          </select>
          {courseId && lessons.length === 0 && (
            <p className="mt-1 text-[10px] text-[#A1A397]">
              Add lessons in the Course Builder first — quizzes attach to lessons.
            </p>
          )}
        </div>
        <div>
          <label className="block text-[11px] font-bold text-[#38452E] mb-1">Topic</label>
          <input
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g. The Psalms of David"
            className="w-full px-3 py-2 border border-[#E8E6DC] rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-[#5F8744]"
          />
        </div>
        <div>
          <label className="block text-[11px] font-bold text-[#38452E] mb-1">Questions</label>
          <div className="flex gap-1.5">
            {[3, 5, 10].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setQuestionCount(n)}
                className={`flex-1 px-2 py-1.5 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                  questionCount === n
                    ? "bg-[#EFF2E5] border-[#C8D8B8] text-[#40572D]"
                    : "bg-white border-[#E8E6DC] text-[#77796E] hover:border-[#D6DCBF]"
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={handleGenerate}
          disabled={!lessonId || !topic.trim() || isGenerating}
          className="w-full flex items-center justify-center gap-2 px-3 py-2.5 bg-linear-to-br from-[#30402C] to-[#40572D] text-white font-bold text-xs rounded-lg shadow-md hover:shadow-lg hover:opacity-95 transition-all disabled:opacity-50 cursor-pointer"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              Generating & saving draft…
            </>
          ) : (
            <>
              <Sparkles className="w-3.5 h-3.5" />
              Generate quiz
            </>
          )}
        </button>

        {error && (
          <div className="flex items-center gap-2 bg-[#F8E3E3] border border-[#F0C8C0] text-[#A33A2C] rounded-xl px-3 py-2.5 text-[11px] font-bold">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
            {error}
          </div>
        )}
      </div>

      {result && (
        <div className="border-t border-[#F2F1EA]">
          <div className="px-4 py-2.5 bg-[#FAF9F3] border-b border-[#E8E6DC] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#477337]" />
            <b className="text-[11px] text-[#292907] truncate">{result.title}</b>
            <span className="ml-auto text-[10px] font-bold text-[#477337] bg-[#E0ECD7] px-2 py-0.5 rounded-full shrink-0">
              {result.questionCount} questions
            </span>
          </div>

          {/* SAVED CONFIRMATION + ACTIONS */}
          <div className="px-4 pt-3 pb-1 space-y-2">
            <p className="font-manrope text-[11px] leading-relaxed text-[#38452E] bg-[#E0ECD7] border border-[#C8D8B8] rounded-lg px-3 py-2">
              ✅ Saved to <b>My Quizzes</b> as a draft ({result.timeLimitMinutes ?? 15} min · pass{" "}
              {result.passingScore ?? 60}%). Review it there, then publish when ready.
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={openMyQuizzes}
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-[#30402C] text-white font-bold text-[11px] rounded-lg hover:bg-[#42563A] transition-colors cursor-pointer"
              >
                Open My Quizzes
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={clearResult}
                className="flex items-center justify-center gap-1.5 px-3 py-2 border border-[#D8D8CC] bg-white font-bold text-[11px] text-[#38452E] rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                New quiz
              </button>
            </div>
          </div>

          {/* QUESTION PREVIEW */}
          <div className="p-4 space-y-4">
            {result.questions.map((q, qi) => (
              <div key={qi}>
                <p className="text-[11px] font-bold text-[#292907] mb-1.5">
                  {qi + 1}. {q.text}
                </p>
                <ul className="space-y-1">
                  {q.choices.map((c, ci) => (
                    <li
                      key={ci}
                      className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[10px] border ${
                        c.isCorrect
                          ? "bg-[#E0ECD7] border-[#C8D8B8] text-[#477337] font-bold"
                          : "bg-white border-[#EFEEE7] text-[#38452E]"
                      }`}
                    >
                      <span className="w-3.5 h-3.5 rounded-full border flex items-center justify-center text-[8px] shrink-0">
                        {c.isCorrect ? "✓" : ""}
                      </span>
                      {c.text}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
