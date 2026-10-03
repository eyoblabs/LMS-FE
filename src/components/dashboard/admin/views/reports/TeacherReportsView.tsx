"use client";

import React from "react";
import { useAdminReportsStore } from "@/stores/admin/useAdminReportsStore";
import { Star, GraduationCap, CheckCircle2, Clock, ChevronLeft, ChevronRight } from "lucide-react";
import { useI18n, formatNumber } from "@/i18n";

export function TeacherReportsView() {
  const { teachers, teacherPage, pagination, setTeacherPage, isLoading } = useAdminReportsStore();
  const { t, language } = useI18n();
  const num = (value: number) => formatNumber(value, language);

  const paginationInfo = pagination.teachers;
  const hasNextPage = teacherPage < paginationInfo.pages;
  const hasPrevPage = teacherPage > 1;

  return (
    <div className="bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] overflow-hidden shadow-sm">
      <div className="p-4 border-b border-[#E8E6DC] dark:border-[#2A2F22] flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-[#292907] dark:text-[#ECE9DD]">{t("adminReports.teachers.title")}</h3>
          <p className="text-xs text-[#7E8272]">{t("adminReports.teachers.subtitle")}</p>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#D9A441]/15 text-[#D9A441]">
          {t("adminReports.teachers.activeInstructors", { n: num(paginationInfo.total) })}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0]/80 dark:bg-[#171D12]/80 text-[11px] font-bold text-[#7E8272] dark:text-[#A6A89B] uppercase">
              <th className="py-3 px-4">{t("adminReports.teachers.instructor")}</th>
              <th className="py-3 px-4">{t("adminReports.teachers.authoredCourses")}</th>
              <th className="py-3 px-4">{t("adminReports.teachers.activeStudents")}</th>
              <th className="py-3 px-4">{t("adminReports.teachers.studentRating")}</th>
              <th className="py-3 px-4">{t("adminReports.teachers.approvalClearance")}</th>
              <th className="py-3 px-4">{t("adminReports.teachers.pendingPeerReviews")}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E8E6DC]/60 dark:divide-[#2A2F22]/60">
            {teachers.map((teacher) => (
              <tr key={teacher.teacherId} className="hover:bg-[#F8F7F0]/50 dark:hover:bg-[#141B12]/50">
                <td className="py-3 px-4">
                  <div className="font-semibold text-[#292907] dark:text-[#ECE9DD]">{teacher.name}</div>
                  <div className="text-[11px] text-[#7E8272]">{teacher.email}</div>
                </td>
                <td className="py-3 px-4 font-medium text-[#292907] dark:text-[#ECE9DD]">
                  <div className="flex items-center gap-1.5"><GraduationCap className="w-3.5 h-3.5 text-[#556B3A]" /> {t("adminReports.teachers.publishedCount", { n: num(teacher.coursesAuthored) })}</div>
                </td>
                <td className="py-3 px-4 font-semibold text-[#292907] dark:text-[#ECE9DD]">{t("adminReports.teachers.learnersCount", { n: num(teacher.totalStudents) })}</td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-1 text-[#D9A441] font-bold">
                    <Star className="w-3.5 h-3.5 fill-[#D9A441]" />
                    <span>{t("adminReports.teachers.ratingValue", { rating: num(teacher.averageRating) })}</span>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-600">
                    <CheckCircle2 className="w-3 h-3" /> {t("adminReports.teachers.percentPass", { n: num(teacher.approvedRate) })}
                  </span>
                </td>
                <td className="py-3 px-4 text-[#7E8272]">
                  {teacher.pendingReviews > 0 ? (
                    <span className="text-amber-600 font-semibold">{t("adminReports.teachers.inQueue", { n: num(teacher.pendingReviews) })}</span>
                  ) : (
                    <span className="text-emerald-600">{t("adminReports.teachers.allCleared")}</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {paginationInfo.pages > 1 && (
        <div className="p-4 border-t border-[#E8E6DC] dark:border-[#2A2F22] flex items-center justify-between">
          <div className="text-xs text-[#7E8272]">
            Showing {(teacherPage - 1) * paginationInfo.pageSize + 1} to {Math.min(teacherPage * paginationInfo.pageSize, paginationInfo.total)} of {paginationInfo.total}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setTeacherPage(teacherPage - 1)}
              disabled={!hasPrevPage || isLoading}
              className="p-2 rounded-lg hover:bg-[#F8F7F0] dark:hover:bg-[#2A2F22] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4 text-[#7E8272]" />
            </button>
            <span className="text-xs font-semibold text-[#292907] dark:text-[#ECE9DD] px-2">
              Page {teacherPage} of {paginationInfo.pages}
            </span>
            <button
              onClick={() => setTeacherPage(teacherPage + 1)}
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
