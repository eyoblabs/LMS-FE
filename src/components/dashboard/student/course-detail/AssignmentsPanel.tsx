"use client";

import React from "react";
import { FileText, ArrowRight } from "lucide-react";
import { useCourseTabDataStore } from "@/stores/student/useStudentCourseViewStore";

export function AssignmentsPanel() {
  const { assignments, isLoadingAssignments } = useCourseTabDataStore();

  if (isLoadingAssignments) {
    return (
      <div className="space-y-3" aria-busy="true">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-16 rounded-xl bg-[#F0EDE2] dark:bg-[#283121] animate-pulse" />
        ))}
      </div>
    );
  }

  if (!assignments || assignments.length === 0) {
    return (
      <div className="p-10 text-center space-y-2">
        <FileText className="w-8 h-8 text-[#9EA695] mx-auto" />
        <h3 className="text-sm font-semibold text-[#1B2117] dark:text-[#EAEFE6]">
          No assignments yet
        </h3>
        <p className="text-xs text-[#7A8172] dark:text-[#8D9685]">
          Assignments will appear here once your instructor publishes them.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-[#1A2117] border border-[#E8E6DC] dark:border-[#2D3528] rounded-2xl overflow-hidden shadow-2xs">
      <div className="p-5 border-b border-[#E8E6DC] dark:border-[#2D3528]">
        <h3 className="text-sm font-bold text-[#1B2117] dark:text-[#EAEFE6]">
          Course assignments
        </h3>
        <p className="text-[10px] text-[#7A8172] dark:text-[#8D9685] mt-0.5">
          {assignments.length} assignment{assignments.length !== 1 ? "s" : ""}
        </p>
      </div>

      <div className="divide-y divide-[#E8E6DC] dark:divide-[#2D3528]">
        {assignments.map((assignment) => {
          const dueDate = assignment.dueDate ? new Date(assignment.dueDate) : null;
          const dueLabel = dueDate
            ? `Due ${dueDate.toLocaleDateString("en-US", { month: "short", day: "numeric" })}`
            : "No due date";

          return (
            <div
              key={assignment.id}
              className="group flex items-center justify-between p-4 sm:px-5 hover:bg-[#F9FBF6] dark:hover:bg-[#1F271B] transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 shrink-0 rounded-lg bg-[#EEF2E8] dark:bg-[#232B1E] flex items-center justify-center">
                  <FileText className="w-4 h-4 text-[#30402C] dark:text-[#A4C294]" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs sm:text-sm font-medium text-[#1E231B] dark:text-[#ECEFE6] truncate">
                    {assignment.title}
                  </h4>
                  <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[10px] font-medium text-[#7A8272] dark:text-[#8D9685]">
                  {dueLabel}
                </span>
                    {assignment.maxScore > 0 && (
                      <span className="text-[10px] text-[#7A8272] dark:text-[#8D9685]">
                        &middot; {assignment.maxScore} pts
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <ArrowRight className="w-4 h-4 text-[#9EA695] group-hover:text-[#263622] dark:group-hover:text-[#E8ECE2] group-hover:translate-x-0.5 transition-all shrink-0" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
