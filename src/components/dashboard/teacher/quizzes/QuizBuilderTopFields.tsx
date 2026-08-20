"use client";

import React from "react";
import { Course } from "@/types/teacher";

interface QuizBuilderTopFieldsProps {
  courses: Course[];
  selectedCourseLessons: { id: string; title: string }[];
  courseId: string;
  setCourseId: (id: string) => void;
  lessonId: string;
  setLessonId: (id: string) => void;
  quizTitle: string;
  setQuizTitle: (title: string) => void;
  timeLimit: string;
  setTimeLimit: (limit: string) => void;
}

export function QuizBuilderTopFields({
  courses,
  selectedCourseLessons,
  courseId,
  setCourseId,
  lessonId,
  setLessonId,
  quizTitle,
  setQuizTitle,
  timeLimit,
  setTimeLimit,
}: QuizBuilderTopFieldsProps) {
  return (
    <div className="space-y-4">
      {courses.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-[#38452E] mb-1">Course</label>
            <select
              value={courseId}
              onChange={(e) => {
                setCourseId(e.target.value);
                setLessonId("");
              }}
              className="w-full px-3.5 py-2.5 border border-[#C9D1B9] rounded-xl text-xs bg-white focus:outline-none focus:ring-2 focus:ring-[#30402C]"
            >
              <option value="">Select a course…</option>
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-[#38452E] mb-1">Lesson</label>
            <select
              value={lessonId}
              onChange={(e) => setLessonId(e.target.value)}
              disabled={!courseId}
              className="w-full px-3.5 py-2.5 border border-[#C9D1B9] rounded-xl text-xs bg-white focus:outline-none focus:ring-2 focus:ring-[#30402C] disabled:bg-gray-50 disabled:opacity-50"
            >
              <option value="">
                {courseId ? "Select a lesson…" : "Select course first"}
              </option>
              {selectedCourseLessons.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.title}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-[#38452E] mb-1.5">
            Quiz title
          </label>
          <input
            type="text"
            value={quizTitle}
            onChange={(e) => setQuizTitle(e.target.value)}
            placeholder="e.g. Qene Meter Quiz"
            className="w-full px-3.5 py-2.5 border border-[#C9D1B9] rounded-xl text-xs bg-white focus:outline-none focus:ring-2 focus:ring-[#30402C] placeholder-[#A1A397]"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#38452E] mb-1.5">
            Time limit (minutes)
          </label>
          <input
            type="number"
            value={timeLimit}
            onChange={(e) => setTimeLimit(e.target.value)}
            placeholder="20"
            className="w-full px-3.5 py-2.5 border border-[#C9D1B9] rounded-xl text-xs bg-white focus:outline-none focus:ring-2 focus:ring-[#30402C] placeholder-[#A1A397]"
          />
        </div>
      </div>
    </div>
  );
}
