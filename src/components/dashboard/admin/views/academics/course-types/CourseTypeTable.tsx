"use client";

import React from "react";
import { Eye, Edit3, Trash2, Award, Clock } from "lucide-react";
import { AcademicCourseType, CourseDeliveryMode } from "@/types/admin/courseType";
import { useI18n, formatNumber, type TranslationKey } from "@/i18n";

interface CourseTypeTableProps {
  courseTypes: AcademicCourseType[];
  isLoading: boolean;
  onInspect: (t: AcademicCourseType) => void;
  onEdit: (t: AcademicCourseType) => void;
  onDelete: (id: string) => void;
}

/** `CourseDeliveryMode` is a fixed backend enum — map it, never compare translated text. */
const DELIVERY_MODE_LABEL_KEY: Record<CourseDeliveryMode, TranslationKey> = {
  Live: "adminCourseTypes.modeLive",
  "Self-Paced": "adminStatus.selfPaced",
  Hybrid: "adminCourseTypes.modeHybrid",
  "Traditional Gubaye": "adminCourseTypes.modeTraditionalGubaye",
  Audit: "adminCourseTypes.modeAudit",
};

export function CourseTypeTable({ courseTypes, isLoading, onInspect, onEdit, onDelete }: CourseTypeTableProps) {
  const { t, language } = useI18n();

  if (isLoading && courseTypes.length === 0) {
    return (
      <div className="bg-white dark:bg-[#1A2217] rounded-2xl border border-[#EBE8DC] dark:border-[#2C3826] p-6 space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-10 bg-[#F4F1E6] dark:bg-[#253320] rounded-xl animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-[#1A2217] rounded-2xl border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs overflow-hidden font-manrope">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#FAF9F5] dark:bg-[#161D13] border-b border-[#F0EFEA] dark:border-[#2C3826] text-[10px] font-bold text-[#7B8573] dark:text-[#9DA694] tracking-wider uppercase">
            <tr>
              <th className="px-5 py-3">{t("adminCourseTypes.colModalityName")}</th>
              <th className="px-5 py-3">{t("adminCommon.code")}</th>
              <th className="px-5 py-3">{t("adminCourseTypes.colMode")}</th>
              <th className="px-5 py-3">{t("adminCourseTypes.colCourses")}</th>
              <th className="px-5 py-3">{t("adminCourseTypes.colStudents")}</th>
              <th className="px-5 py-3">{t("adminCourseTypes.colFeatures")}</th>
              <th className="px-5 py-3 text-right">{t("adminCommon.actions")}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0EFEA] dark:divide-[#2C3826]">
            {courseTypes.map((type) => (
              <tr key={type.id} className="hover:bg-black/[0.02] dark:hover:bg-white/[0.02] transition-colors">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-8 h-8 rounded-xl flex items-center justify-center font-bold text-white text-xs"
                      style={{ backgroundColor: type.color || "#30402C" }}
                    >
                      {type.deliveryMode.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div className="font-bold text-[#1E281C] dark:text-[#ECE9DD]">{type.name}</div>
                      <div className="text-[11px] text-[#40572D] dark:text-[#A9DEA5]">{type.nameAmharic}</div>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5 font-mono text-[11px] font-semibold text-[#7A8272] dark:text-[#9DA694]">
                  {type.code}
                </td>
                <td className="px-5 py-3.5 font-semibold text-[#1E281C] dark:text-[#ECE9DD]">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#EAF1E7] text-[#2C5228] dark:bg-[#1E2E1B] dark:text-[#A9DEA5]">
                    {t(DELIVERY_MODE_LABEL_KEY[type.deliveryMode])}
                  </span>
                </td>
                <td className="px-5 py-3.5 font-semibold text-[#1E281C] dark:text-[#ECE9DD]">
                  {t("adminCourseTypes.coursesCount", { n: formatNumber(type.courseCount, language) })}
                </td>
                <td className="px-5 py-3.5 text-[#7A8272] dark:text-[#9DA694]">
                  {t("adminCourseTypes.studentsCount", { n: formatNumber(type.studentCount, language) })}
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-1.5">
                    {type.hasCertificate && (
                      <span title={t("adminCourseTypes.certificateTooltip")}>
                        <Award className="w-3.5 h-3.5 text-[#D9A441]" />
                      </span>
                    )}
                    {type.hasAttendance && (
                      <span title={t("adminCourseTypes.attendanceTooltip")}>
                        <Clock className="w-3.5 h-3.5 text-[#40572D]" />
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-5 py-3.5 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      type="button"
                      onClick={() => onInspect(type)}
                      className="p-1.5 rounded-lg text-[#7A8272] hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
                      title={t("adminCommon.inspect")}
                      aria-label={t("adminCommon.inspect")}
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onEdit(type)}
                      className="p-1.5 rounded-lg text-[#7A8272] hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
                      title={t("adminCommon.edit")}
                      aria-label={t("adminCommon.edit")}
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(type.id)}
                      className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors cursor-pointer"
                      title={t("adminCommon.delete")}
                      aria-label={t("adminCommon.delete")}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
