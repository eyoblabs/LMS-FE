"use client";

import React, { useState } from "react";
import {
  teacherCourses,
  teacherCourseFilters,
  teacherCourseFilterCounts,
  TeacherModal,
} from "@/data/data";

interface TeacherCoursesViewProps {
  onOpenModal: (modal: TeacherModal) => void;
  onOpenBuilder: () => void;
}

export function TeacherCoursesView({ onOpenModal, onOpenBuilder }: TeacherCoursesViewProps) {
  const [courseFilter, setCourseFilter] = useState("All courses");

  const filteredCourses =
    courseFilter === "All courses"
      ? teacherCourses
      : teacherCourses.filter(
          (c) => c.status.toLowerCase() === courseFilter.toLowerCase().replace("drafts", "draft")
        );

  return (
    <div className="content p-6">
      {/* PAGE HEADER */}
      <section className="page-head flex justify-between items-end mb-6">
        <div>
          <span className="eyebrow text-xs font-bold tracking-wider text-[#66705B] uppercase block">
            COURSE MANAGEMENT
          </span>
          <h1 className="text-3xl font-bold font-bricolage text-[#292907]">My courses</h1>
          <p className="text-xs text-[#77796E]">Build and guide meaningful learning experiences.</p>
        </div>
        <button
          type="button"
          className="primary px-4 py-2.5 bg-[#30402C] text-white font-bold text-xs rounded-lg hover:bg-[#42563A] transition-colors"
          onClick={() => onOpenModal("create")}
        >
          ＋ Create course
        </button>
      </section>

      {/* FILTER TOOLBAR */}
      <div className="course-toolbar flex justify-between items-center mb-6">
        <div className="tabs flex gap-2">
          {teacherCourseFilters.map((x) => (
            <button
              key={x}
              type="button"
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                courseFilter === x ? "bg-[#E6EADB] text-[#35462C] font-bold" : "text-gray-600 hover:text-gray-900"
              }`}
              onClick={() => setCourseFilter(x)}
            >
              {x}
              <span className="ml-1.5 text-[10px] opacity-75">
                {teacherCourseFilterCounts[x] || 0}
              </span>
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            className="filter px-3 py-1.5 text-xs font-semibold border border-[#E8E6DC] rounded-lg bg-white hover:bg-gray-50"
          >
            ≡ Filters
          </button>
          <button
            type="button"
            className="filter px-3 py-1.5 text-xs font-semibold border border-[#E8E6DC] rounded-lg bg-white hover:bg-gray-50"
          >
            ⇅ Sort
          </button>
        </div>
      </div>

      {/* COURSES CARDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {filteredCourses.map((c, i) => (
          <article
            key={i}
            className="card course-card ref-course-card bg-white border border-[#E7E6E6] rounded-2xl p-2 pb-6 flex flex-col gap-4 hover:border-[#D9A441] transition-all cursor-pointer shadow-sm hover:shadow-md"
            onClick={onOpenBuilder}
          >
            <div
              className="ref-cover relative h-[218px] mx-1 rounded-xl bg-cover bg-center overflow-hidden"
              style={{ backgroundImage: "url('/assets/course-cover.png')" }}
            >
              <span className="ref-type absolute top-3 left-3 bg-white/95 text-[#292907] px-2.5 py-1 rounded-full text-[10px] font-bold">
                {c.type}
              </span>
            </div>
            <div className="ref-course-meta px-5 flex justify-between text-xs font-medium text-[#292907]">
              <span>◷ {c.type === "Long-term program" ? "2 years" : "8 weeks"}</span>
              <span>★ {c.status === "Published" ? "4.9" : "New"}</span>
            </div>
            <div className="ref-course-title px-5 font-bricolage font-semibold text-lg text-[#292907] min-h-[50px]">
              {c.title}
            </div>
            <button
              type="button"
              className="ref-course-cta mx-5 h-12 border border-[#BABAB5] rounded-full text-xs font-bold text-[#292907] uppercase relative flex items-center justify-center hover:bg-gray-50 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                onOpenBuilder();
              }}
            >
              <span>View course</span>
              <span className="absolute right-1 top-1 w-10 h-10 rounded-full bg-[#D9A441] flex items-center justify-center text-lg text-[#292907]">
                →
              </span>
            </button>
          </article>
        ))}
      </div>

      {/* COURSES TABLE */}
      <div className="course-table panel bg-white border border-[#E8E6DC] rounded-xl overflow-hidden mb-6">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#FAF9F3] text-gray-500 font-bold uppercase text-[10px]">
            <tr>
              <th className="p-3 pl-4">COURSE</th>
              <th className="p-3">TYPE</th>
              <th className="p-3">STATUS</th>
              <th className="p-3">LEARNERS</th>
              <th className="p-3">COMPLETION</th>
              <th className="p-3">UPDATED</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EFEEE7]">
            {filteredCourses.map((c, i) => (
              <tr key={i} className="hover:bg-gray-50 transition-colors">
                <td className="p-3 pl-4 font-bold text-gray-900 flex items-center gap-3">
                  <div className="w-9 h-8 rounded bg-gradient-to-br from-[#31472A] to-[#D6A23E] text-[#FFECC0] flex items-center justify-center font-bold">
                    ✣
                  </div>
                  {c.title}
                </td>
                <td className="p-3 text-gray-600">{c.type}</td>
                <td className="p-3">
                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      c.status === "Published"
                        ? "bg-[#E0ECD7] text-[#477337]"
                        : c.status === "Under review"
                        ? "bg-[#F6E9C6] text-[#916818]"
                        : "bg-[#EBEAE4] text-[#6C6C64]"
                    }`}
                  >
                    {c.status}
                  </span>
                </td>
                <td className="p-3 text-gray-600">{c.learners}</td>
                <td className="p-3 text-gray-600">{c.completion}</td>
                <td className="p-3 text-gray-600">Today</td>
                <td className="p-3">
                  <button
                    type="button"
                    className="text-gray-400 hover:text-gray-700"
                    onClick={onOpenBuilder}
                  >
                    ⋮
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* INLINE PROMPT CARD */}
      <div className="empty-inline bg-[#EEF1E5] border border-dashed border-[#C9D1B9] rounded-xl p-5 flex flex-col sm:flex-row items-center gap-4">
        <span className="text-3xl text-[#77905E]">＋</span>
        <div className="flex-1 text-center sm:text-left">
          <b className="font-bricolage text-sm text-[#292907] block">Start your next learning experience</b>
          <p className="text-xs text-[#737669] mt-0.5">
            Create a course yourself, or send materials to the Gemgami team for assisted publishing.
          </p>
        </div>
        <button
          type="button"
          className="secondary px-4 py-2 bg-white border border-[#D8D8CC] text-[#38452E] font-bold text-xs rounded-lg hover:bg-gray-50 transition-colors"
          onClick={() => onOpenModal("create")}
        >
          Create course
        </button>
      </div>
    </div>
  );
}
