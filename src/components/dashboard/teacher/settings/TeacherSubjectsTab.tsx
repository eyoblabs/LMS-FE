"use client";

import React from "react";

interface TeacherSubjectsTabProps {
  subjects: string[];
}

export function TeacherSubjectsTab({ subjects }: TeacherSubjectsTabProps) {
  return (
    <div className="space-y-3">
      <h4 className="text-xs font-bold text-[#292907] dark:text-[#F3F5EE]">
        Active Teaching Curriculums
      </h4>
      {subjects.length === 0 && (
        <p className="text-xs text-[#77796E] dark:text-[#8D9685]">
          No subjects selected during onboarding yet.
        </p>
      )}
      <div className="space-y-2">
        {subjects.map((s) => (
          <div
            key={s}
            className="flex items-center justify-between p-3 rounded-xl border border-[#E8E6DC] dark:border-[#2D3528] bg-[#FCFCFA] dark:bg-[#161D13]"
          >
            <span className="text-xs font-bold text-[#292907] dark:text-[#E8EFE4]">
              {s}
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#E2ECD8] text-[#263622] font-semibold">
              Active
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
