"use client";

import React from "react";
import { GeneratedQuizData } from "@/stores/teacher/useTeacherAiCoursePackStore";

interface CoursePackQuizViewProps {
  quiz: GeneratedQuizData;
}

export function CoursePackQuizView({ quiz }: CoursePackQuizViewProps) {
  return (
    <div className="space-y-3 pt-2">
      <div className="p-3 bg-[#F4F6ED] rounded-xl border border-[#DCE4D0] flex items-center justify-between">
        <span className="text-xs font-bold text-[#30402C]">
          Quiz: {quiz.title} ({quiz.questionCount} Questions)
        </span>
        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
          Saved as Draft in Quizzes
        </span>
      </div>
      <div className="space-y-2">
        {quiz.questions.map((q, qidx) => (
          <div key={qidx} className="p-3 bg-white rounded-xl border border-[#E8E6DC] text-xs space-y-2">
            <span className="font-bold text-[#30402C]">
              {qidx + 1}. {q.text}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
              {q.choices.map((choice, cidx) => (
                <div
                  key={cidx}
                  className={`p-2 rounded-lg text-xs border ${
                    cidx === q.correctIndex
                      ? "bg-emerald-50 border-emerald-300 font-bold text-emerald-900"
                      : "bg-[#FAFAF5] border-[#E8E6DC] text-[#38452E]"
                  }`}
                >
                  {String.fromCharCode(65 + cidx)}. {choice}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
