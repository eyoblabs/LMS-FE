"use client";

import React from "react";
import { CalendarRange, Users } from "lucide-react";
import { Cohort } from "@/lib/api/teacherApi";

interface CohortCardItemProps {
  cohort: Cohort;
  onOpenEnrollments: (cohort: Cohort) => void;
  onOpenCancel: (cohort: Cohort) => void;
}

export function CohortCardItem({
  cohort,
  onOpenEnrollments,
  onOpenCancel,
}: CohortCardItemProps) {
  return (
    <div
      className={`bg-white border border-[#E8E6DC] rounded-xl p-5 flex flex-col justify-between space-y-4 hover:border-[#D6DCBF] transition-all ${
        cohort.isCancelled ? "opacity-60" : ""
      }`}
    >
      <div>
        <div className="flex justify-between items-start gap-2 mb-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#FAF9F3] border border-[#E8E6DC] flex items-center justify-center">
              <CalendarRange className="w-4 h-4 text-[#30402C]" />
            </div>
            <h3 className="font-bold text-sm font-bricolage text-[#292907] leading-snug">
              {cohort.name}
            </h3>
          </div>
          <span
            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
              cohort.isCancelled
                ? "bg-[#F8E3E3] text-[#A33A2C]"
                : cohort.isFull
                ? "bg-[#F6E9C6] text-[#916818]"
                : "bg-[#E0ECD7] text-[#477337]"
            }`}
          >
            {cohort.isCancelled ? "Cancelled" : cohort.isFull ? "Full" : "Active"}
          </span>
        </div>
        <p className="text-xs text-[#77796E] font-medium">
          {cohort.courseTitle || "Course"} · {cohort.studentCount ?? 0}
          {cohort.maxStudents ? ` / ${cohort.maxStudents}` : ""} students
        </p>
        {cohort.startsAt && (
          <p className="text-[11px] text-[#A1A397] mt-1">
            Starts {new Date(cohort.startsAt).toLocaleDateString()}
          </p>
        )}
        {cohort.cancelledReason && (
          <p className="text-[11px] text-[#A33A2C] mt-1">Reason: {cohort.cancelledReason}</p>
        )}
      </div>

      <div className="flex items-center gap-2 pt-2 border-t border-[#F2F1EA]">
        <button
          type="button"
          className="px-3 py-1.5 bg-white border border-[#D8D8CC] text-[#38452E] font-bold text-xs rounded-md hover:bg-gray-50 transition-colors cursor-pointer"
          onClick={() => onOpenEnrollments(cohort)}
        >
          <Users className="w-3.5 h-3.5 inline mr-1" />
          Enrollments
        </button>
        {!cohort.isCancelled && (
          <button
            type="button"
            className="px-3 py-1.5 bg-white border border-[#F0C8C0] text-[#A33A2C] font-bold text-xs rounded-md hover:bg-[#FDF3F1] transition-colors cursor-pointer"
            onClick={() => onOpenCancel(cohort)}
          >
            Cancel cohort
          </button>
        )}
      </div>
    </div>
  );
}
