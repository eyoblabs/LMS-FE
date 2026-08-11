"use client";

import React, { useState } from "react";
import { CheckCircle2, Video, FileText, MoreVertical, X } from "lucide-react";
import { teacherBuilderTabs, teacherLessonTypes, TeacherModal } from "@/data/data";

interface TeacherCourseBuilderProps {
  onClose: () => void;
  onSubmitForReview: () => void;
}

export function TeacherCourseBuilder({
  onClose,
  onSubmitForReview,
}: TeacherCourseBuilderProps) {
  const [builderTab, setBuilderTab] = useState("Curriculum");
  const [lessonDrawer, setLessonDrawer] = useState(false);

  return (
    <div className="builder fixed inset-0 bg-[#FBFAF5] z-[100] flex flex-col animate-fadeIn">
      {/* HEADER */}
      <header className="h-16 bg-white border-b border-[#E8E6DC] px-6 flex justify-between items-center shrink-0">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="text-xl font-bold text-gray-700 hover:text-black transition-colors"
            onClick={onClose}
          >
            ←
          </button>
          <div>
            <small className="text-[9px] font-bold text-[#6B7266] block tracking-wider uppercase">
              COURSE BUILDER
            </small>
            <b className="font-bricolage text-base font-bold text-[#292907]">The Book of Psalms</b>
          </div>
          <span className="px-2 py-0.5 bg-[#EFEFE8] text-[#73766B] text-[9px] font-bold rounded-full ml-2">
            DRAFT
          </span>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            className="px-4 py-2 border border-[#D8D8CC] rounded-lg text-xs font-bold bg-white text-[#38452E] hover:bg-gray-50 transition-colors"
          >
            Preview
          </button>
          <button
            type="button"
            className="px-4 py-2 bg-[#30402C] text-white rounded-lg text-xs font-bold hover:bg-[#42563A] transition-colors"
            onClick={onSubmitForReview}
          >
            Submit for review →
          </button>
        </div>
      </header>

      {/* BODY */}
      <div className="flex-1 flex overflow-hidden">
        {/* SIDEBAR SETUP STEPS */}
        <aside className="w-60 bg-[#F4F4EC] border-r border-[#E8E6DC] p-6 space-y-2 shrink-0">
          <b className="text-[9px] font-bold text-[#777A70] tracking-wider block mb-2 uppercase">
            COURSE SETUP
          </b>
          {teacherBuilderTabs.map((x) => (
            <button
              key={x}
              type="button"
              className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-medium flex items-center justify-between transition-colors ${
                builderTab === x ? "bg-[#E4EAD8] text-[#354B2D] font-bold" : "text-[#5D6157] hover:bg-black/5"
              }`}
              onClick={() => setBuilderTab(x)}
            >
              <span>{x}</span>
              {x === "Basic information" && <CheckCircle2 className="w-3.5 h-3.5 text-[#5F8744]" />}
            </button>
          ))}
        </aside>

        {/* CURRICULUM MAIN EDIT CONTENT */}
        <section className="flex-1 p-10 overflow-y-auto max-w-4xl">
          <div className="flex justify-between items-end mb-6">
            <div>
              <span className="text-[10px] font-bold tracking-wider text-[#66705B] uppercase block">
                CURRICULUM
              </span>
              <h1 className="text-3xl font-bold font-bricolage text-[#292907]">{builderTab}</h1>
              <p className="text-xs text-[#77796E] mt-1">
                Organize your modules and add learning experiences in the right sequence.
              </p>
            </div>
            <button
              type="button"
              className="px-4 py-2 bg-[#30402C] text-white text-xs font-bold rounded-lg hover:bg-[#42563A] transition-colors"
              onClick={() => setLessonDrawer(true)}
            >
              ＋ Add lesson
            </button>
          </div>

          <div className="bg-white border border-[#E0E2D7] rounded-xl mb-4 overflow-hidden shadow-sm">
            <div className="p-4 bg-[#FAF9F3] flex items-center gap-3 border-b border-[#EFEEE7]">
              <b className="font-bricolage text-sm text-[#292907]">Module 1 · The Psalms as prayer</b>
              <span className="text-xs text-[#82857A] ml-auto">3 lessons · 1h 15m</span>
            </div>
            <div className="divide-y divide-[#EFEEE7]">
              <div className="p-3 px-5 flex items-center gap-3 hover:bg-gray-50">
                <Video className="w-4 h-4 text-[#57743F]" />
                <div className="flex-1">
                  <b className="text-xs text-[#292907] block">Welcome to the Psalms</b>
                  <span className="text-[10px] text-gray-500">Video · 12 min</span>
                </div>
                <MoreVertical className="w-4 h-4 text-gray-400 cursor-pointer" />
              </div>
              <div className="p-3 px-5 flex items-center gap-3 hover:bg-gray-50">
                <FileText className="w-4 h-4 text-[#57743F]" />
                <div className="flex-1">
                  <b className="text-xs text-[#292907] block">Reading the Book of Psalms</b>
                  <span className="text-[10px] text-gray-500">PDF · 25 min</span>
                </div>
                <MoreVertical className="w-4 h-4 text-gray-400 cursor-pointer" />
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ADD LESSON DRAWER */}
      {lessonDrawer && (
        <div className="drawer fixed right-0 top-0 bottom-0 w-96 bg-white shadow-2xl border-l border-[#E8E6DC] p-6 z-[110] flex flex-col animate-fadeIn">
          <button
            type="button"
            className="self-end text-gray-400 hover:text-gray-600 text-lg font-bold"
            onClick={() => setLessonDrawer(false)}
          >
            ×
          </button>
          <span className="text-xs font-bold text-[#66705B] uppercase block mb-1">NEW LESSON</span>
          <h2 className="text-xl font-bold font-bricolage text-[#292907] mb-4">
            Choose a learning experience
          </h2>
          <div className="space-y-2">
            {teacherLessonTypes.map((t, idx) => (
              <button
                key={idx}
                type="button"
                className="w-full p-3 border-t border-[#E8E6DC] flex items-center gap-3 text-left hover:bg-gray-50 transition-colors"
                onClick={() => setLessonDrawer(false)}
              >
                <span className="w-7 h-7 rounded bg-[#E6EADB] text-[#557341] flex items-center justify-center text-xs font-bold">
                  {t.icon}
                </span>
                <b className="text-xs text-[#292907] flex-1">{t.name}</b>
                <span className="text-xs text-gray-400">→</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
