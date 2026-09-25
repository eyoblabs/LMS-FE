"use client";

import React from "react";
import { useAdminReportsStore } from "@/stores/admin/useAdminReportsStore";
import { Star, GraduationCap, CheckCircle2, Clock } from "lucide-react";

export function TeacherReportsView() {
  const { teachers } = useAdminReportsStore();

  return (
    <div className="bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] overflow-hidden shadow-sm">
      <div className="p-4 border-b border-[#E8E6DC] dark:border-[#2A2F22] flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-[#292907] dark:text-[#ECE9DD]">Instructor Productivity & Course Ratings</h3>
          <p className="text-xs text-[#7E8272]">Audit course authoring output, student enrollments per teacher, and quality ratings.</p>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#D9A441]/15 text-[#D9A441]">
          {teachers.length} Active Instructors
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0]/80 dark:bg-[#171D12]/80 text-[11px] font-bold text-[#7E8272] dark:text-[#A6A89B] uppercase">
              <th className="py-3 px-4">Instructor</th>
              <th className="py-3 px-4">Authored Courses</th>
              <th className="py-3 px-4">Active Students</th>
              <th className="py-3 px-4">Student Rating</th>
              <th className="py-3 px-4">Approval Clearance</th>
              <th className="py-3 px-4">Pending Peer Reviews</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E8E6DC]/60 dark:divide-[#2A2F22]/60">
            {teachers.map((t) => (
              <tr key={t.teacherId} className="hover:bg-[#F8F7F0]/50 dark:hover:bg-[#141B12]/50">
                <td className="py-3 px-4">
                  <div className="font-semibold text-[#292907] dark:text-[#ECE9DD]">{t.name}</div>
                  <div className="text-[11px] text-[#7E8272]">{t.email}</div>
                </td>
                <td className="py-3 px-4 font-medium text-[#292907] dark:text-[#ECE9DD]">
                  <div className="flex items-center gap-1.5"><GraduationCap className="w-3.5 h-3.5 text-[#556B3A]" /> {t.coursesAuthored} Published</div>
                </td>
                <td className="py-3 px-4 font-semibold text-[#292907] dark:text-[#ECE9DD]">{t.totalStudents} Learners</td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-1 text-[#D9A441] font-bold">
                    <Star className="w-3.5 h-3.5 fill-[#D9A441]" />
                    <span>{t.averageRating} / 5.0</span>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-600">
                    <CheckCircle2 className="w-3 h-3" /> {t.approvedRate}% Pass
                  </span>
                </td>
                <td className="py-3 px-4 text-[#7E8272]">
                  {t.pendingReviews > 0 ? (
                    <span className="text-amber-600 font-semibold">{t.pendingReviews} in queue</span>
                  ) : (
                    <span className="text-emerald-600">All cleared</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
