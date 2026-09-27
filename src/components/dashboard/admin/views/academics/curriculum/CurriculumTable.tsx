"use client";

import React from "react";
import { Edit3, Trash2, ArrowUpRight } from "lucide-react";
import { CurriculumModule } from "@/types/admin/academics";
import { cn } from "@/lib/utils";
import { useI18n, statusKey, CURRICULUM_LIFECYCLE_KEY } from "@/i18n";
import { CurriculumTableSkeleton } from "./CurriculumTableSkeleton";

interface CurriculumTableProps {
  modules: CurriculumModule[];
  isLoading?: boolean;
  onInspect: (mod: CurriculumModule) => void;
  onEdit: (mod: CurriculumModule) => void;
  onDelete: (id: string) => void;
}

const STATUS_STYLES: Record<string, string> = {
  Active: "bg-[#EAF1E7] text-[#2C5228] dark:bg-[#1E2C1C] dark:text-[#A9DEA5]",
  Draft: "bg-[#F3EFE6] text-[#8C6218] dark:bg-[#322A1E] dark:text-[#F3CA7E]",
  Review: "bg-[#FFF8EB] text-[#D9A441] dark:bg-[#2C2417] dark:text-[#EFC784]",
  Archived: "bg-[#F0EFEA] text-[#7A8272] dark:bg-[#282E24] dark:text-[#C5CCBE]",
};

export function CurriculumTable({
  modules,
  isLoading,
  onInspect,
  onEdit,
  onDelete,
}: CurriculumTableProps) {
  const { t } = useI18n();

  return (
    <div className="bg-white dark:bg-[#1A2217] rounded-2xl border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs overflow-hidden font-manrope">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#FAF9F5] dark:bg-[#1E271B] border-b border-[#F0EFEA] dark:border-[#2A3424]">
            <tr>
              <th className="px-5 py-3 text-[10px] font-bold text-[#7B8573] dark:text-[#9DA694] uppercase tracking-wider">
                {t("adminCurriculum.thModule")}
              </th>
              <th className="px-4 py-3 text-[10px] font-bold text-[#7B8573] dark:text-[#9DA694] uppercase tracking-wider">
                {t("adminCurriculum.thTrack")}
              </th>
              <th className="px-4 py-3 text-[10px] font-bold text-[#7B8573] dark:text-[#9DA694] uppercase tracking-wider">
                {t("adminCurriculum.thLevel")}
              </th>
              <th className="px-4 py-3 text-[10px] font-bold text-[#7B8573] dark:text-[#9DA694] uppercase tracking-wider text-center">
                {t("adminCurriculum.thCredits")}
              </th>
              <th className="px-4 py-3 text-[10px] font-bold text-[#7B8573] dark:text-[#9DA694] uppercase tracking-wider text-center">
                {t("adminCurriculum.thLessons")}
              </th>
              <th className="px-4 py-3 text-[10px] font-bold text-[#7B8573] dark:text-[#9DA694] uppercase tracking-wider text-center">
                {t("adminCurriculum.thStatus")}
              </th>
              <th className="px-5 py-3 text-[10px] font-bold text-[#7B8573] dark:text-[#9DA694] uppercase tracking-wider text-right">
                {t("adminCurriculum.thActions")}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0EFEA] dark:divide-[#2A3424]">
            {isLoading ? (
              <CurriculumTableSkeleton rows={modules.length > 0 ? modules.length : 6} />
            ) : (
              modules.map((m) => (
                <tr
                  key={m.id}
                  className="hover:bg-[#FAF9F5] dark:hover:bg-[#1E2519] transition-colors"
                >
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#F2F0E6] dark:bg-[#232C1F] text-[#555C4D] dark:text-[#C5CCBE]">
                        {m.code}
                      </span>
                      <strong className="text-[#1E281C] dark:text-[#ECE9DD] text-xs">
                        {m.title}
                      </strong>
                    </div>
                    <p className="text-[11px] text-[#556B3A] dark:text-[#A3B88A] mt-0.5">
                      {m.titleAmharic}
                    </p>
                  </td>
                  <td className="px-4 py-3.5 text-[#555C4D] dark:text-[#C5CCBE] max-w-[200px] truncate">
                    {m.programName.split("—")[0].trim()}
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="font-semibold text-[#1E281C] dark:text-[#ECE9DD]">
                      {t("adminCurriculum.yearLabel", { year: m.academicYear })}
                    </span>
                    <span className="text-[10px] text-[#7B8573] ml-1">
                      {t("adminCurriculum.semShort", { sem: m.semester })}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-center font-bold text-[#D9A441]">
                    {m.credits}
                  </td>
                  <td className="px-4 py-3.5 text-center font-bold text-[#2C5228] dark:text-[#A9DEA5]">
                    {m.totalLessons}
                  </td>
                  <td className="px-4 py-3.5 text-center">
                    <span
                      className={cn(
                        "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase",
                        STATUS_STYLES[m.status] || STATUS_STYLES.Active
                      )}
                    >
                      {t(statusKey(CURRICULUM_LIFECYCLE_KEY, m.status, CURRICULUM_LIFECYCLE_KEY.Active))}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => onInspect(m)}
                        className="p-1.5 rounded-lg text-[#7B8573] hover:text-[#292907] dark:hover:text-[#ECE9DD] hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
                        title={t("adminCurriculum.inspectSyllabus")}
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onEdit(m)}
                        className="p-1.5 rounded-lg text-[#7B8573] hover:text-[#292907] dark:hover:text-[#ECE9DD] hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
                        title={t("adminCurriculum.editModuleTitle")}
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(m.id)}
                        className="p-1.5 rounded-lg text-[#7B8573] hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors cursor-pointer"
                        title={t("adminCurriculum.deleteModuleTitle")}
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
