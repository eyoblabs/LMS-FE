"use client";

import React from "react";
import { AdminTeacherUser } from "@/types/admin/teacher";
import { AdminTeacherTableRow } from "./AdminTeacherTableRow";
import { AdminTeacherPagination } from "./AdminTeacherPagination";
import { AdminTeacherTableSkeleton } from "./AdminTeacherTableSkeleton";
import { GraduationCap } from "lucide-react";
import { useI18n } from "@/i18n";

interface AdminTeacherTableProps {
  teachers: AdminTeacherUser[];
  isLoading: boolean;
  totalCount: number;
  currentPage: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onManage: (teacher: AdminTeacherUser) => void;
  onApprove: (id: string, isApproved: boolean) => Promise<boolean>;
  onApproveAi: (id: string, isAiApproved: boolean) => Promise<boolean>;
}

export function AdminTeacherTable({
  teachers,
  isLoading,
  totalCount,
  currentPage,
  pageSize,
  onPageChange,
  onManage,
  onApprove,
  onApproveAi,
}: AdminTeacherTableProps) {
  const { t } = useI18n();

  return (
    <div className="bg-white dark:bg-[#1A2217] rounded-2xl border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs overflow-hidden font-manrope">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#FAF9F5] dark:bg-[#1E271B] border-b border-[#F0EFEA] dark:border-[#2A3424] text-[10px] font-bold text-[#7B8573] dark:text-[#9DA694] tracking-wider uppercase">
            <tr>
              <th className="px-5 py-3">{t("adminTeachers.table.teacherName")}</th>
              <th className="px-5 py-3">{t("adminTeachers.table.contact")}</th>
              <th className="px-5 py-3">{t("adminTeachers.table.specialization")}</th>
              <th className="px-5 py-3">{t("adminTeachers.table.status")}</th>
              <th className="px-5 py-3">{t("adminTeachers.table.joinedDate")}</th>
              <th className="px-5 py-3 text-right">{t("adminTeachers.table.actions")}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0EFEA] dark:divide-[#2A3424]">
            {isLoading ? (
              <AdminTeacherTableSkeleton rows={teachers.length > 0 ? Math.min(teachers.length, pageSize) : 6} />
            ) : teachers.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-5 py-12 text-center text-[#7A8272] dark:text-[#9DA694]">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <GraduationCap className="w-8 h-8 text-gray-400" />
                    <p className="font-semibold text-sm text-[#292907] dark:text-[#ECE9DD]">
                      {t("adminTeachers.table.empty")}
                    </p>
                    <p className="text-xs">{t("adminTeachers.table.emptyHint")}</p>
                  </div>
                </td>
              </tr>
            ) : (
              teachers.map((teacher) => (
                <AdminTeacherTableRow
                  key={teacher.id}
                  teacher={teacher}
                  onManage={onManage}
                  onApprove={onApprove}
                  onApproveAi={onApproveAi}
                />
              ))
            )}
          </tbody>
        </table>
      </div>

      <AdminTeacherPagination
        currentPage={currentPage}
        totalCount={totalCount}
        pageSize={pageSize}
        onPageChange={onPageChange}
        isLoading={isLoading}
      />
    </div>
  );
}
