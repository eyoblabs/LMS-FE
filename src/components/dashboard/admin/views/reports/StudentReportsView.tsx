"use client";

import React from "react";
import { useAdminReportsStore } from "@/stores/admin/useAdminReportsStore";
import { Award, BookOpen, CheckCircle, Clock, ChevronLeft, ChevronRight } from "lucide-react";
import { useI18n, formatNumber, INTL_LOCALE } from "@/i18n";

export function StudentReportsView() {
  const { students, studentPage, pagination, setStudentPage, isLoading } = useAdminReportsStore();
  const { t, language } = useI18n();
  const num = (value: number) => formatNumber(value, language);

  const paginationInfo = pagination.students;
  const hasNextPage = studentPage < paginationInfo.pages;
  const hasPrevPage = studentPage > 1;

  return (
    <div className="bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] overflow-hidden shadow-sm">
      <div className="p-4 border-b border-[#E8E6DC] dark:border-[#2A2F22] flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-[#292907] dark:text-[#ECE9DD]">{t("adminReports.students.title")}</h3>
          <p className="text-xs text-[#7E8272]">{t("adminReports.students.subtitle")}</p>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#40572D]/10 text-[#40572D] dark:text-[#A3B88C]">
          {t("adminReports.students.learnersTracked", { n: num(paginationInfo.total) })}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0]/80 dark:bg-[#171D12]/80 text-[11px] font-bold text-[#7E8272] dark:text-[#A6A89B] uppercase">
              <th className="py-3 px-4">{t("adminReports.students.learner")}</th>
              <th className="py-3 px-4">{t("adminReports.students.enrolledCourses")}</th>
              <th className="py-3 px-4">{t("adminReports.students.completedLessons")}</th>
              <th className="py-3 px-4">{t("adminReports.students.quizAvg")}</th>
              <th className="py-3 px-4">{t("adminReports.students.completionProgress")}</th>
              <th className="py-3 px-4">{t("adminReports.students.lastSeen")}</th>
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
                  <div className="flex items-center gap-1.5"><BookOpen className="w-3.5 h-3.5 text-[#556B3A]" /> {t("adminReports.students.coursesCount", { n: num(s.coursesEnrolled) })}</div>
                </td>
                <td className="py-3 px-4 text-[#7E8272]">{t("adminReports.students.lessonsCount", { n: num(s.completedLessons) })}</td>
                <td className="py-3 px-4 font-bold text-[#292907] dark:text-[#ECE9DD]">
                  <div className="flex items-center gap-1 text-[#D9A441]"><Award className="w-3.5 h-3.5" /> {num(s.averageQuizScore)}%</div>
                </td>
                <td className="py-3 px-4">
                  <div className="w-32 bg-[#E8E6DC] dark:bg-[#2A2F22] h-2 rounded-full overflow-hidden">
                    <div className="bg-[#40572D] h-full rounded-full" style={{ width: `${s.completionRate}%` }} />
                  </div>
                  <span className="text-[10px] text-[#7E8272] mt-1 block">{t("adminReports.students.percentFinished", { n: num(s.completionRate) })}</span>
                </td>
                <td className="py-3 px-4 text-[#7E8272]">{new Date(s.lastActive).toLocaleDateString(INTL_LOCALE[language])}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {paginationInfo.pages > 1 && (
        <div className="p-4 border-t border-[#E8E6DC] dark:border-[#2A2F22] flex items-center justify-between">
          <div className="text-xs text-[#7E8272]">
            Showing {(studentPage - 1) * paginationInfo.pageSize + 1} to {Math.min(studentPage * paginationInfo.pageSize, paginationInfo.total)} of {paginationInfo.total}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setStudentPage(studentPage - 1)}
              disabled={!hasPrevPage || isLoading}
              className="p-2 rounded-lg hover:bg-[#F8F7F0] dark:hover:bg-[#2A2F22] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4 text-[#7E8272]" />
            </button>
            <span className="text-xs font-semibold text-[#292907] dark:text-[#ECE9DD] px-2">
              Page {studentPage} of {paginationInfo.pages}
            </span>
            <button
              onClick={() => setStudentPage(studentPage + 1)}
              disabled={!hasNextPage || isLoading}
              className="p-2 rounded-lg hover:bg-[#F8F7F0] dark:hover:bg-[#2A2F22] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4 text-[#7E8272]" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
