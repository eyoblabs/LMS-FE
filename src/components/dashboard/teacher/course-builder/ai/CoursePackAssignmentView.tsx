"use client";

import React from "react";
import { GeneratedAssignmentData } from "@/stores/teacher/useTeacherAiCoursePackStore";

interface CoursePackAssignmentViewProps {
  assignments: GeneratedAssignmentData[];
}

export function CoursePackAssignmentView({ assignments }: CoursePackAssignmentViewProps) {
  return (
    <div className="space-y-3 pt-2">
      <div className="p-3 bg-[#F4F6ED] rounded-xl border border-[#DCE4D0]">
        <span className="text-xs font-bold text-[#30402C]">Generated Research &amp; Reflection Assignments</span>
      </div>
      <div className="space-y-2">
        {assignments.map((a, aidx) => (
          <div key={aidx} className="p-4 bg-white rounded-xl border border-[#E8E6DC] text-xs space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#30402C]">{a.title}</span>
              <span className="text-[10px] text-[#77796E]">Max Score: {a.maxScore} pts</span>
            </div>
            <p className="text-[#38452E] whitespace-pre-wrap leading-relaxed">{a.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
