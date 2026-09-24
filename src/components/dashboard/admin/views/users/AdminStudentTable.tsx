"use client";

import React from "react";
import { AdminStudentUser } from "@/types/admin/student";
import { AdminStudentTableRow } from "./AdminStudentTableRow";
import { AdminStudentPagination } from "./AdminStudentPagination";
import { Users } from "lucide-react";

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
  return (
    <div className="bg-white dark:bg-[#1A2217] rounded-2xl border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#FAF9F5] dark:bg-[#1E271B] border-b border-[#F0EFEA] dark:border-[#2A3424] text-[10px] font-bold text-[#7B8573] dark:text-[#9DA694] tracking-wider uppercase">
            <tr>
              <th className="px-5 py-3">STUDENT NAME</th>
              <th className="px-5 py-3">CONTACT</th>
              <th className="px-5 py-3">STATUS</th>
              <th className="px-5 py-3">JOINED DATE</th>
              <th className="px-5 py-3 text-right">ACTIONS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0EFEA] dark:divide-[#2A3424]">
            {isLoading && students.length === 0 ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} className="animate-pulse">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-800" />
                      <div className="space-y-1.5 flex-1">
                        <div className="h-3.5 bg-gray-200 dark:bg-gray-800 rounded w-28" />
                        <div className="h-2.5 bg-gray-200 dark:bg-gray-800 rounded w-36" />
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="h-3 bg-gray-200 dark:bg-gray-800 rounded w-24" />
                  </td>
                  <td className="px-5 py-4">
                    <div className="h-5 bg-gray-200 dark:bg-gray-800 rounded-full w-16" />
                  </td>
                  <td className="px-5 py-4">
                    <div className="h-3 bg-gray-200 dark:bg-gray-800 rounded w-20" />
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="h-7 bg-gray-200 dark:bg-gray-800 rounded-lg w-16 ml-auto" />
                  </td>
                </tr>
              ))
            ) : students.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-5 py-12 text-center text-[#7A8272] dark:text-[#9DA694]">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <Users className="w-8 h-8 text-gray-400" />
                    <p className="font-semibold text-sm text-[#292907] dark:text-[#ECE9DD]">
                      No students found
                    </p>
                    <p className="text-xs">Try adjusting your search or filters.</p>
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
