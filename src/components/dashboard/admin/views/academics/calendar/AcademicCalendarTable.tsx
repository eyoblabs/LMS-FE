"use client";

import React from "react";
import { Eye, Edit3, Trash2 } from "lucide-react";
import { AcademicCalendarEvent } from "@/types/admin/calendar";
import { useI18n, formatStudentDate, type TranslationKey } from "@/i18n";

type CalendarSemester = AcademicCalendarEvent["semester"];

const EVENT_TYPE_KEY: Record<AcademicCalendarEvent["eventType"], TranslationKey> = {
  Academic: "adminAcademicCalendar.typeAcademic",
  Holiday: "adminAcademicCalendar.typeHoliday",
  Exam: "adminAcademicCalendar.typeExam",
  Admission: "adminAcademicCalendar.typeAdmission",
  Semester: "adminAcademicCalendar.typeSemester",
  Graduation: "adminAcademicCalendar.typeGraduation",
};

const SEMESTER_KEY: Record<CalendarSemester, TranslationKey> = {
  "Semester I": "adminAcademicCalendar.semesterOne",
  "Semester II": "adminAcademicCalendar.semesterTwo",
  "Summer Kiremt": "adminAcademicCalendar.summerKiremt",
  Annual: "adminAcademicCalendar.annualTerm",
};

const EVENT_STATUS_KEY: Record<AcademicCalendarEvent["status"], TranslationKey> = {
  Scheduled: "adminStatus.scheduled",
  Ongoing: "adminStatus.ongoing",
  Completed: "adminStatus.completed",
  Postponed: "adminAcademicCalendar.statusPostponed",
};

interface AcademicCalendarTableProps {
  events: AcademicCalendarEvent[];
  isLoading: boolean;
  calendarFormat: "ethiopian" | "gregorian";
  onInspect: (e: AcademicCalendarEvent) => void;
  onEdit: (e: AcademicCalendarEvent) => void;
  onDelete: (id: string) => void;
}

export function AcademicCalendarTable({
  events,
  isLoading,
  calendarFormat,
  onInspect,
  onEdit,
  onDelete,
}: AcademicCalendarTableProps) {
  const { t, language } = useI18n();

  if (isLoading && events.length === 0) {
    return (
      <div className="bg-white dark:bg-[#1A2217] rounded-2xl border border-[#EBE8DC] dark:border-[#2C3826] p-6 space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-10 bg-[#F4F1E6] dark:bg-[#253320] rounded-xl animate-pulse" />
        ))}
      </div>
    );
  }

  const gregorianDate = (value?: string) =>
    formatStudentDate(value, language, { year: "numeric", month: "short", day: "numeric" });

  return (
    <div className="bg-white dark:bg-[#1A2217] rounded-2xl border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs overflow-hidden font-manrope">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#FAF9F5] dark:bg-[#161D13] border-b border-[#F0EFEA] dark:border-[#2C3826] text-[10px] font-bold text-[#7B8573] dark:text-[#9DA694] tracking-wider uppercase">
            <tr>
              <th className="px-5 py-3">{t("adminAcademicCalendar.columnMilestone")}</th>
              <th className="px-5 py-3">{t("adminCommon.category")}</th>
              <th className="px-5 py-3">{t("adminAcademicCalendar.columnPrimaryDate")}</th>
              <th className="px-5 py-3">{t("adminAcademicCalendar.columnSecondaryDate")}</th>
              <th className="px-5 py-3">{t("adminAcademicCalendar.columnSemester")}</th>
              <th className="px-5 py-3">{t("adminCommon.status")}</th>
              <th className="px-5 py-3 text-right">{t("adminCommon.actions")}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0EFEA] dark:divide-[#2C3826]">
            {events.map((event) => {
              const primary = calendarFormat === "ethiopian" ? event.ethiopianStartDate : gregorianDate(event.startDate);
              const secondary = calendarFormat === "ethiopian" ? gregorianDate(event.startDate) : event.ethiopianStartDate;

              return (
                <tr key={event.id} className="hover:bg-black/2 dark:hover:bg-white/2 transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="font-bold text-[#1E281C] dark:text-[#ECE9DD]">{event.title}</div>
                    <div className="text-[11px] text-[#40572D] dark:text-[#A9DEA5]">{event.titleAmharic}</div>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#F4F1E6] dark:bg-[#253320] text-[#7A8272] dark:text-[#ECE9DD]">
                      {t(EVENT_TYPE_KEY[event.eventType])}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 font-semibold text-[#1E281C] dark:text-[#ECE9DD]">{primary}</td>
                  <td className="px-5 py-3.5 text-[#7A8272] dark:text-[#9DA694]">{secondary}</td>
                  <td className="px-5 py-3.5 text-[#7A8272] dark:text-[#9DA694]">{t(SEMESTER_KEY[event.semester])}</td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${event.status === "Completed"
                          ? "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300"
                          : event.status === "Ongoing"
                            ? "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400"
                            : "bg-[#EAF1E7] text-[#2C5228] dark:bg-[#1E2E1B] dark:text-[#A9DEA5]"
                        }`}
                    >
                      {t(EVENT_STATUS_KEY[event.status])}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => onInspect(event)}
                        className="p-1.5 rounded-lg text-[#7A8272] hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
                        title={t("adminCommon.inspect")}
                        aria-label={t("adminCommon.inspect")}
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onEdit(event)}
                        className="p-1.5 rounded-lg text-[#7A8272] hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
                        title={t("adminCommon.edit")}
                        aria-label={t("adminCommon.edit")}
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(event.id)}
                        className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors cursor-pointer"
                        title={t("adminCommon.delete")}
                        aria-label={t("adminCommon.delete")}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
