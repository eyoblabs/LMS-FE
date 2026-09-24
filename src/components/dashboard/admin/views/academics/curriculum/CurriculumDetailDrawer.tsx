"use client";

import React from "react";
import { X, Award, Clock, BookOpen, CheckCircle, FileText } from "lucide-react";
import { CurriculumModule } from "@/types/admin/academics";
import { cn } from "@/lib/utils";

interface CurriculumDetailDrawerProps {
  module: CurriculumModule | null;
  isOpen: boolean;
  onClose: () => void;
}

const STATUS_STYLES: Record<string, string> = {
  Active: "bg-[#EAF1E7] text-[#2C5228] dark:bg-[#1E2C1C] dark:text-[#A9DEA5]",
  Draft: "bg-[#F3EFE6] text-[#8C6218] dark:bg-[#322A1E] dark:text-[#F3CA7E]",
  Review: "bg-[#FFF8EB] text-[#D9A441] dark:bg-[#2C2417] dark:text-[#EFC784]",
  Archived: "bg-[#F0EFEA] text-[#7A8272] dark:bg-[#282E24] dark:text-[#C5CCBE]",
};

export function CurriculumDetailDrawer({ module, isOpen, onClose }: CurriculumDetailDrawerProps) {
  if (!isOpen || !module) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-manrope">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-xl bg-white dark:bg-[#182016] border-l border-[#EFEEE7] dark:border-[#2C3826] shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-6 border-b border-[#EFEEE7] dark:border-[#2C3826] flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-[#F2F0E6] dark:bg-[#232C1F] text-[#555C4D] dark:text-[#C5CCBE]">
                  {module.code}
                </span>
                <span
                  className={cn(
                    "px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase",
                    STATUS_STYLES[module.status] || STATUS_STYLES.Active
                  )}
                >
                  {module.status}
                </span>
              </div>
              <h2 className="text-xl font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD]">
                {module.title}
              </h2>
              <p className="text-sm font-semibold text-[#556B3A] dark:text-[#A3B88A]">
                {module.titleAmharic}
              </p>
              <p className="text-xs text-[#7A8272] dark:text-[#9DA694] mt-1 font-medium">
                Track: {module.programName} · Year {module.academicYear} (Semester {module.semester})
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-[#7B8573] hover:text-[#292907] dark:hover:text-[#ECE9DD] hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1E271B] border border-[#EFEEE7] dark:border-[#2A3424] text-center">
                <Award className="w-4 h-4 mx-auto text-[#D9A441] mb-1" />
                <p className="text-base font-bold text-[#1E281C] dark:text-[#ECE9DD]">
                  {module.credits}
                </p>
                <p className="text-[10px] text-[#7B8573] dark:text-[#9DA694]">Credit Units</p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1E271B] border border-[#EFEEE7] dark:border-[#2A3424] text-center">
                <Clock className="w-4 h-4 mx-auto text-[#7A8272] mb-1" />
                <p className="text-base font-bold text-[#1E281C] dark:text-[#ECE9DD]">
                  {module.lectureHours + module.practicalHours}h
                </p>
                <p className="text-[10px] text-[#7B8573] dark:text-[#9DA694]">
                  {module.lectureHours}L + {module.practicalHours}P
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1E271B] border border-[#EFEEE7] dark:border-[#2A3424] text-center">
                <BookOpen className="w-4 h-4 mx-auto text-[#2C5228] dark:text-[#A9DEA5] mb-1" />
                <p className="text-base font-bold text-[#1E281C] dark:text-[#ECE9DD]">
                  {module.totalLessons}
                </p>
                <p className="text-[10px] text-[#7B8573] dark:text-[#9DA694]">Curriculum Units</p>
              </div>
            </div>

            {/* Description */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694] mb-2">
                Course Description & Scope
              </h4>
              <p className="text-xs text-[#292907] dark:text-[#ECE9DD] leading-relaxed bg-[#FAF9F5] dark:bg-[#1E271B] p-3.5 rounded-xl border border-[#EFEEE7] dark:border-[#2A3424]">
                {module.description}
              </p>
            </div>

            {/* Competencies */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694] mb-2 flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-[#2C5228] dark:text-[#A9DEA5]" />
                Core Learning Competencies
              </h4>
              <div className="space-y-1.5">
                {module.competencies.map((comp, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1E271B] border border-[#EFEEE7] dark:border-[#2A3424] flex items-center gap-2 text-xs text-[#292907] dark:text-[#ECE9DD]"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#EAF1E7] dark:bg-[#1E2C1C] text-[#2C5228] dark:text-[#A9DEA5] text-[10px] font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span className="font-medium">{comp}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Assessment Rubric */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694] mb-2 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-[#D9A441]" />
                Assessment & Passing Criteria
              </h4>
              <div className="p-3.5 rounded-xl bg-[#FAF9F5] dark:bg-[#1E271B] border border-[#EFEEE7] dark:border-[#2A3424] space-y-2 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-[#7B8573] dark:text-[#9DA694]">Evaluation Method:</span>
                  <span className="font-semibold text-[#1E281C] dark:text-[#ECE9DD]">
                    {module.assessmentMethod}
                  </span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-[#F0EFEA] dark:border-[#2A3424]">
                  <span className="text-[#7B8573] dark:text-[#9DA694]">Minimum Passing Grade:</span>
                  <span className="px-2 py-0.5 rounded-md bg-[#FFF8EB] dark:bg-[#2C2417] text-[#D9A441] font-bold">
                    {module.passingScore}%
                  </span>
                </div>
              </div>
            </div>

            {/* Prerequisites */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694] mb-2">
                Prerequisites & Preparation
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {module.prerequisites.length > 0 ? (
                  module.prerequisites.map((pre, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#F2F0E6] dark:bg-[#222B1E] text-[#555C4D] dark:text-[#C5CCBE]"
                    >
                      {pre}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-[#7B8573]">No prerequisite modules required.</span>
                )}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-[#EFEEE7] dark:border-[#2C3826] bg-[#FAF9F5] dark:bg-[#1E271B] flex justify-between items-center text-xs text-[#7A8272] dark:text-[#9DA694]">
            <span>Last revised: {module.updatedAt}</span>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-white dark:bg-[#283C25] border border-[#E0DED4] dark:border-[#2A3424] rounded-xl text-xs font-bold hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
