"use client";

import React from "react";
import { CourseDetailFull } from "@/types/student/courseDetail";

export function CourseRequirementsCard({ req }: { req: CourseDetailFull["requirements"] }) {
  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-[#1C2218] border border-[#E7E5DB] dark:border-[#2C3425] shadow-2xs space-y-4 min-h-[220px]">
      <div>
        <span className="text-[10px] font-bold tracking-wider uppercase text-[#888F80] dark:text-[#9EA596]">
          Course requirements
        </span>
        <h2 className="text-base font-bold text-[#1B2117] dark:text-[#EAEFE6] mt-0.5">
          What completion requires
        </h2>
      </div>

      <div className="space-y-4 divide-y divide-[#F0EDE2] dark:divide-[#283121]">
        <div className="flex items-center justify-between text-xs pt-1">
          <span className="font-bold text-[#1B2117] dark:text-[#ECF0E7]">
            {req.totalLessons} lessons
          </span>
          <span className="text-[#757D6D] dark:text-[#9DA596]">
            {req.completedLessons} completed
          </span>
        </div>

        <div className="flex items-center justify-between text-xs pt-3">
          <span className="font-bold text-[#1B2117] dark:text-[#ECF0E7]">
            {req.totalQuizzes} quizzes
          </span>
          <span className="text-[#757D6D] dark:text-[#9DA596]">
            {req.passedQuizzes} passed
          </span>
        </div>

        <div className="flex items-center justify-between text-xs pt-3">
          <span className="font-bold text-[#1B2117] dark:text-[#ECF0E7]">
            Final oral assessment
          </span>
          <span className="text-[#757D6D] dark:text-[#9DA596]">
            {req.assessmentNote}
          </span>
        </div>
      </div>
    </div>
  );
}
