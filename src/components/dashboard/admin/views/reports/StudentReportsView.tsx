"use client";

import React from "react";
import { useAdminReportsStore } from "@/stores/admin/useAdminReportsStore";
import { Award, BookOpen, CheckCircle, Clock } from "lucide-react";

export function StudentReportsView() {
  const { students } = useAdminReportsStore();

  return (
    <div className="bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] overflow-hidden shadow-sm">
      <div className="p-4 border-b border-[#E8E6DC] dark:border-[#2A2F22] flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-[#292907] dark:text-[#ECE9DD]">Student Cohort Analytics</h3>
          <p className="text-xs text-[#7E8272]">Completion metrics, active lessons, and assessment performance across all programs.</p>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#40572D]/10 text-[#40572D] dark:text-[#A3B88C]">
          {students.length} Learners Tracked
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0]/80 dark:bg-[#171D12]/80 text-[11px] font-bold text-[#7E8272] dark:text-[#A6A89B] uppercase">
              <th className="py-3 px-4">Learner</th>
              <th className="py-3 px-4">Enrolled Courses</th>
              <th className="py-3 px-4">Completed Lessons</th>
              <th className="py-3 px-4">Quiz Avg</th>
              <th className="py-3 px-4">Completion Progress</th>
              <th className="py-3 px-4">Last Seen</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E8E6DC]/60 dark:divide-[#2A2F22]/60">
            {students.map((s) => (
              <tr key={s.studentId} className="hover:bg-[#F8F7F0]/50 dark:hover:bg-[#141B12]/50">
                <td className="py-3 px-4">
                  <div className="font-semibold text-[#292907] dark:text-[#ECE9DD]">{s.name}</div>
                  <div className="text-[11px] text-[#7E8272]">{s.email}</div>
                </td>
                <td className="py-3 px-4 font-medium text-[#292907] dark:text-[#ECE9DD]">
                  <div className="flex items-center gap-1.5"><BookOpen className="w-3.5 h-3.5 text-[#556B3A]" /> {s.coursesEnrolled} Courses</div>
                </td>
                <td className="py-3 px-4 text-[#7E8272]">{s.completedLessons} Lessons</td>
                <td className="py-3 px-4 font-bold text-[#292907] dark:text-[#ECE9DD]">
                  <div className="flex items-center gap-1 text-[#D9A441]"><Award className="w-3.5 h-3.5" /> {s.averageQuizScore}%</div>
                </td>
                <td className="py-3 px-4">
                  <div className="w-32 bg-[#E8E6DC] dark:bg-[#2A2F22] h-2 rounded-full overflow-hidden">
                    <div className="bg-[#40572D] h-full rounded-full" style={{ width: `${s.completionRate}%` }} />
                  </div>
                  <span className="text-[10px] text-[#7E8272] mt-1 block">{s.completionRate}% Finished</span>
                </td>
                <td className="py-3 px-4 text-[#7E8272]">{new Date(s.lastActive).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
