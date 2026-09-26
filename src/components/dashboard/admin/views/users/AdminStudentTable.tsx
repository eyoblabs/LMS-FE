"use client";

import React from "react";
import { AdminStudentUser } from "@/types/admin/student";
import { AdminStudentTableRow } from "./AdminStudentTableRow";
import { AdminStudentPagination } from "./AdminStudentPagination";
import { AdminStudentTableSkeleton } from "./AdminStudentTableSkeleton";
import { Users } from "lucide-react";
import { useI18n } from "@/i18n";

interface AdminStudentTableProps {
  students: AdminStudentUser[];
  isLoading: boolean;
  totalCount: number;
  currentPage: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onManage: (student: AdminStudentUser) => void;
}

export function AdminStudentTable({
  students,
  isLoading,
  totalCount,
  currentPage,
  pageSize,
  onPageChange,
  onManage,
}: AdminStudentTableProps) {
  const { t } = useI18n();
  return (
    <div className="bg-white dark:bg-[#1A2217] rounded-2xl border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#FAF9F5] dark:bg-[#1E271B] border-b border-[#F0EFEA] dark:border-[#2A3424] text-[10px] font-bold text-[#7B8573] dark:text-[#9DA694] tracking-wider uppercase">
            <tr>
              <th className="px-5 py-3">{t("adminUsers.columnStudentName")}</th>
              <th className="px-5 py-3">{t("adminUsers.columnContact")}</th>
              <th className="px-5 py-3">{t("adminUsers.columnStatus")}</th>
              <th className="px-5 py-3">{t("adminUsers.columnJoinedDate")}</th>
              <th className="px-5 py-3 text-right">{t("adminUsers.columnActions")}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0EFEA] dark:divide-[#2A3424]">
            {isLoading ? (
              <AdminStudentTableSkeleton rows={students.length > 0 ? Math.min(students.length, pageSize) : 6} />
            ) : students.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-5 py-12 text-center text-[#7A8272] dark:text-[#9DA694]">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <Users className="w-8 h-8 text-gray-400" />
                    <p className="font-semibold text-sm text-[#292907] dark:text-[#ECE9DD]">
                      {t("adminUsers.noStudentsFound")}
                    </p>
                    <p className="text-xs">{t("adminCommon.noResultsHint")}</p>
                  </div>
                </td>
              </tr>
            ) : (
              students.map((student) => (
                <AdminStudentTableRow
                  key={student.id}
                  student={student}
                  onManage={onManage}
                />
              ))
            )}
          </tbody>
        </table>
      </div>

      <AdminStudentPagination
        currentPage={currentPage}
        totalCount={totalCount}
        pageSize={pageSize}
        onPageChange={onPageChange}
        isLoading={isLoading}
      />
    </div>
  );
}
