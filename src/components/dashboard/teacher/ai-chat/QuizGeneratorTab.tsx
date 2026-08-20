"use client";

import React, { useState } from "react";
import { Sparkles, Loader2, AlertTriangle, CheckCircle2 } from "lucide-react";
import { useTeacherAiQuizStore, useTeacherCoursesStore } from "@/stores/teacher";

export function QuizGeneratorTab() {
  const { result, isGenerating, error, generateQuiz } = useTeacherAiQuizStore();
  const { courses, lessons, fetchCourseDetail } = useTeacherCoursesStore();
  const [courseId, setCourseId] = useState("");
  const [lessonId, setLessonId] = useState("");
  const [topic, setTopic] = useState("");

  const handleCourseChange = async (id: string) => {
    setCourseId(id);
    setLessonId("");
    if (id) await fetchCourseDetail(id);
  };

  return (
    <div className="flex-1 overflow-y-auto bg-[#FCFBF7] min-h-0">
      <div className="px-4 py-3 border-b border-[#F2F1EA]">
        <b className="text-xs font-bricolage text-[#292907] block">Quiz generator</b>
        <span className="text-[10px] text-[#77796E]">AI drafts a 5-question MCQ saved as a draft.</span>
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
            disabled={!courseId}
            className="w-full px-3 py-2 border border-[#E8E6DC] rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-[#5F8744] bg-white disabled:opacity-50"
          >
            <option value="">Select a lesson</option>
            {lessons.map((l) => (
              <option key={l.id} value={l.id}>
                {l.title}
              </option>
            ))}
          </select>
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
        <button
          type="button"
          onClick={() => generateQuiz(lessonId, topic.trim())}
          disabled={!lessonId || !topic.trim() || isGenerating}
          className="w-full flex items-center justify-center gap-2 px-3 py-2.5 bg-linear-to-br from-[#30402C] to-[#40572D] text-white font-bold text-xs rounded-lg shadow-md hover:shadow-lg hover:opacity-95 transition-all disabled:opacity-50 cursor-pointer"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              Generating…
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
              {result.questionCount}
            </span>
          </div>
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
            <p className="text-[9px] text-[#A1A397]">Saved as a draft quiz — review before publishing.</p>
          </div>
        </div>
      )}
    </div>
  );
}
