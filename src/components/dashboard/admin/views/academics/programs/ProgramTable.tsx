"use client";

import React from "react";
import { Edit3, Trash2, ArrowUpRight } from "lucide-react";
import { AcademicProgram, ProgramStatus } from "@/types/admin/academics";
import { cn } from "@/lib/utils";
import { ProgramTableSkeleton } from "./ProgramTableSkeleton";
import { useI18n, formatNumber, type TranslationKey } from "@/i18n";

interface ProgramTableProps {
  programs: AcademicProgram[];
  isLoading?: boolean;
  onInspect: (prog: AcademicProgram) => void;
  onEdit: (prog: AcademicProgram) => void;
  onDelete: (id: string) => void;
}

const STATUS_STYLES: Record<string, string> = {
  Active: "bg-[#EAF1E7] text-[#2C5228] dark:bg-[#1E2C1C] dark:text-[#A9DEA5]",
  Draft: "bg-[#F3EFE6] text-[#8C6218] dark:bg-[#322A1E] dark:text-[#F3CA7E]",
  Review: "bg-[#FFF8EB] text-[#D9A441] dark:bg-[#2C2417] dark:text-[#EFC784]",
  Archived: "bg-[#F0EFEA] text-[#7A8272] dark:bg-[#282E24] dark:text-[#C5CCBE]",
};

const STATUS_KEY: Record<ProgramStatus, TranslationKey> = {
  Active: "adminStatus.active",
  Draft: "adminStatus.draft",
  Review: "adminStatus.inReview",
  Archived: "adminStatus.archived",
};

export function ProgramTable({
  programs,
  isLoading,
  onInspect,
  onEdit,
  onDelete,
}: ProgramTableProps) {
  const { t, language } = useI18n();
  return (
    <div className="bg-white dark:bg-[#1A2217] rounded-2xl border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs overflow-hidden font-manrope">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#FAF9F5] dark:bg-[#1E271B] border-b border-[#F0EFEA] dark:border-[#2A3424]">
            <tr>
              <th className="px-5 py-3 text-[10px] font-bold text-[#7B8573] dark:text-[#9DA694] uppercase tracking-wider">
                {t("adminPrograms.colProgramCode")}
              </th>
              <th className="px-4 py-3 text-[10px] font-bold text-[#7B8573] dark:text-[#9DA694] uppercase tracking-wider">
                {t("adminPrograms.colDepartment")}
              </th>
              <th className="px-4 py-3 text-[10px] font-bold text-[#7B8573] dark:text-[#9DA694] uppercase tracking-wider">
                {t("adminPrograms.colDuration")}
              </th>
              <th className="px-4 py-3 text-[10px] font-bold text-[#7B8573] dark:text-[#9DA694] uppercase tracking-wider text-center">
                {t("adminPrograms.colStudents")}
              </th>
              <th className="px-4 py-3 text-[10px] font-bold text-[#7B8573] dark:text-[#9DA694] uppercase tracking-wider text-center">
                {t("adminPrograms.colCourses")}
              </th>
              <th className="px-4 py-3 text-[10px] font-bold text-[#7B8573] dark:text-[#9DA694] uppercase tracking-wider text-center">
                {t("adminCommon.status")}
              </th>
              <th className="px-5 py-3 text-[10px] font-bold text-[#7B8573] dark:text-[#9DA694] uppercase tracking-wider text-right">
                {t("adminCommon.actions")}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0EFEA] dark:divide-[#2A3424]">
            {isLoading ? (
              <ProgramTableSkeleton rows={programs.length > 0 ? programs.length : 6} />
            ) : (
              programs.map((p) => (
              <tr
                key={p.id}
                className="hover:bg-[#FAF9F5] dark:hover:bg-[#1E2519] transition-colors"
              >
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#F2F0E6] dark:bg-[#232C1F] text-[#555C4D] dark:text-[#C5CCBE]">
                      {p.code}
                    </span>
                    <strong className="text-[#1E281C] dark:text-[#ECE9DD] text-xs">
                      {p.name}
                    </strong>
                  </div>
                  <p className="text-[11px] text-[#556B3A] dark:text-[#A3B88A] mt-0.5">
                    {p.nameAmharic}
                  </p>
                </td>
                <td className="px-4 py-3.5 text-[#555C4D] dark:text-[#C5CCBE]">
                  {p.department}
                </td>
                <td className="px-4 py-3.5">
                  <span className="font-semibold text-[#1E281C] dark:text-[#ECE9DD]">
                    {p.duration}
                  </span>
                  <span className="text-[10px] text-[#7B8573] ml-1.5">
                    {t("adminPrograms.semesterShort", {
                      n: formatNumber(p.totalSemesters, language),
                    })}
                  </span>
                </td>
                <td className="px-4 py-3.5 text-center font-bold text-[#2C5228] dark:text-[#A9DEA5]">
                  {formatNumber(p.enrolledStudents, language)}
                </td>
                <td className="px-4 py-3.5 text-center font-bold text-[#8C6218] dark:text-[#F3CA7E]">
                  {formatNumber(p.courseCount, language)}
                </td>
                <td className="px-4 py-3.5 text-center">
                  <span
                    className={cn(
                      "px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase",
                      STATUS_STYLES[p.status] || STATUS_STYLES.Active
                    )}
                  >
                    {t(STATUS_KEY[p.status])}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-right">
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={() => onInspect(p)}
                      className="p-1.5 rounded-lg text-[#283C25] hover:bg-[#283C25]/10 dark:text-[#A9DEA5] transition-colors cursor-pointer"
                      title={t("adminPrograms.curriculumDetails")}
                      aria-label={t("adminPrograms.curriculumDetails")}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onEdit(p)}
                      className="p-1.5 rounded-lg text-[#7B8573] hover:text-[#292907] dark:hover:text-[#ECE9DD] hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
                      title={t("adminCommon.edit")}
                      aria-label={t("adminCommon.edit")}
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(p.id)}
                      className="p-1.5 rounded-lg text-[#7B8573] hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors cursor-pointer"
                      title={t("adminCommon.delete")}
                      aria-label={t("adminCommon.delete")}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
