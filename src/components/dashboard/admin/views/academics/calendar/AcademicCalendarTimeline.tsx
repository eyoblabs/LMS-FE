"use client";

import React, { useState } from "react";
import { MoreHorizontal, Eye, Edit3, Trash2, Calendar, Flame, GraduationCap, Sparkles } from "lucide-react";
import { AcademicCalendarEvent, CalendarEventType } from "@/types/admin/calendar";
import { useI18n, formatStudentDate, type TranslationKey } from "@/i18n";

interface AcademicCalendarTimelineProps {
  events: AcademicCalendarEvent[];
  calendarFormat: "ethiopian" | "gregorian";
  onInspect: (e: AcademicCalendarEvent) => void;
  onEdit: (e: AcademicCalendarEvent) => void;
  onDelete: (id: string) => void;
}

const TYPE_CONFIG: Record<CalendarEventType, { color: string; icon: typeof Calendar }> = {
  Academic: { color: "text-[#2C5228] bg-[#EAF1E7] dark:bg-[#1E2E1B] dark:text-[#A9DEA5]", icon: Calendar },
  Holiday: { color: "text-[#C27A23] bg-[#FDF5E6] dark:bg-[#2A2114] dark:text-[#E8BD70]", icon: Flame },
  Exam: { color: "text-[#7B2CBF] bg-[#F3E8FF] dark:bg-[#281838] dark:text-[#D8B4FE]", icon: GraduationCap },
  Admission: { color: "text-[#D9A441] bg-[#FBF7EE] dark:bg-[#2A2619] dark:text-[#F3CE75]", icon: Sparkles },
  Semester: { color: "text-[#30402C] bg-[#EAE6DC] dark:bg-[#253320] dark:text-[#ECE9DD]", icon: Calendar },
  Graduation: { color: "text-[#1E281C] bg-[#E5E5DF] dark:bg-[#2F342B] dark:text-[#ECE9DD]", icon: GraduationCap },
};

const EVENT_TYPE_KEY: Record<CalendarEventType, TranslationKey> = {
  Academic: "adminAcademicCalendar.typeAcademic",
  Holiday: "adminAcademicCalendar.typeHoliday",
  Exam: "adminAcademicCalendar.typeExam",
  Admission: "adminAcademicCalendar.typeAdmission",
  Semester: "adminAcademicCalendar.typeSemester",
  Graduation: "adminAcademicCalendar.typeGraduation",
};

const SEMESTER_SHORT_KEY: Record<AcademicCalendarEvent["semester"], TranslationKey> = {
  "Semester I": "adminAcademicCalendar.semesterOneShort",
  "Semester II": "adminAcademicCalendar.semesterTwoShort",
  "Summer Kiremt": "adminAcademicCalendar.summerShort",
  Annual: "adminAcademicCalendar.annualShort",
};

const EVENT_STATUS_KEY: Record<AcademicCalendarEvent["status"], TranslationKey> = {
  Scheduled: "adminStatus.scheduled",
  Ongoing: "adminStatus.ongoing",
  Completed: "adminStatus.completed",
  Postponed: "adminAcademicCalendar.statusPostponed",
};

export function AcademicCalendarTimeline({
  events,
  calendarFormat,
  onInspect,
  onEdit,
  onDelete,
}: AcademicCalendarTimelineProps) {
  const { t, language } = useI18n();
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);

  return (
    <div className="space-y-3 font-manrope">
      {events.map((event) => {
        const conf = TYPE_CONFIG[event.eventType] || TYPE_CONFIG.Academic;
        const Icon = conf.icon;
        const primaryDate = calendarFormat === "ethiopian"
          ? event.ethiopianStartDate
          : formatStudentDate(event.startDate, language, { year: "numeric", month: "short", day: "numeric" });
        const secondaryDate = calendarFormat === "ethiopian"
          ? formatStudentDate(event.startDate, language, { year: "numeric", month: "short", day: "numeric" })
          : event.ethiopianStartDate;
        const endDate = calendarFormat === "ethiopian" ? event.ethiopianEndDate : event.endDate
          ? formatStudentDate(event.endDate, language, { year: "numeric", month: "short", day: "numeric" })
          : undefined;
        const primaryBadge = calendarFormat === "ethiopian"
          ? event.ethiopianStartDate.split(" ")[0]
          : formatStudentDate(event.startDate, language, { year: "numeric" });

        return (
          <div
            key={event.id}
            className="p-4 rounded-2xl bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs hover:shadow-md transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative group"
          >
            <div className="flex items-start sm:items-center gap-3.5">
              <div className="w-14 h-14 rounded-2xl bg-[#F6F5F0] dark:bg-[#222E1E] border border-[#EBE8DC] dark:border-[#2C3826] flex flex-col items-center justify-center shrink-0">
                <span className="text-[10px] uppercase font-bold text-[#7A8272] dark:text-[#9DA694]">
                  {t(SEMESTER_SHORT_KEY[event.semester])}
                </span>
                <span className="text-xs font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD]">
                  {primaryBadge}
                </span>
              </div>

              <div>
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1 ${conf.color}`}>
                    <Icon className="w-3 h-3" />
                    {t(EVENT_TYPE_KEY[event.eventType])}
                  </span>
                  <span className="text-[10px] font-mono text-[#7A8272] dark:text-[#9DA694]">
                    {primaryDate}
                    {endDate && ` — ${endDate}`}
                  </span>
                  <span className="text-[10px] text-[#A6ADA0] dark:text-[#64705D]">
                    ({secondaryDate})
                  </span>
                </div>

                <h3 className="font-bricolage font-bold text-sm text-[#1E281C] dark:text-[#ECE9DD]">
                  {event.title}
                </h3>
                <p className="text-xs font-semibold text-[#40572D] dark:text-[#A9DEA5]">
                  {event.titleAmharic}
                </p>
                <p className="text-xs text-[#7A8272] dark:text-[#9DA694] mt-1 line-clamp-1">
                  {event.description}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#F0EFEA] dark:border-[#2C3826]">
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  event.status === "Completed"
                    ? "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300"
                    : event.status === "Ongoing"
                      ? "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400"
                      : "bg-[#EAF1E7] text-[#2C5228] dark:bg-[#1E2E1B] dark:text-[#A9DEA5]"
                }`}
              >
                {t(EVENT_STATUS_KEY[event.status])}
              </span>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setActiveMenuId(activeMenuId === event.id ? null : event.id)}
                  title={t("adminCommon.moreActions")}
                  aria-label={t("adminCommon.moreActions")}
                  className="p-1.5 rounded-lg text-[#7A8272] hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <MoreHorizontal className="w-4 h-4" />
                </button>
                {activeMenuId === event.id && (
                  <div
                    className="absolute right-0 top-8 z-30 w-36 py-1.5 bg-white dark:bg-[#1E261A] border border-[#E8E6DC] dark:border-[#2D3A26] rounded-xl shadow-lg text-xs"
                    onMouseLeave={() => setActiveMenuId(null)}
                  >
                    <button
                      type="button"
                      onClick={() => { setActiveMenuId(null); onInspect(event); }}
                      className="w-full px-3 py-1.5 text-left text-[#1E281C] dark:text-[#ECE9DD] hover:bg-black/5 flex items-center gap-2"
                    >
                      <Eye className="w-3.5 h-3.5" /> {t("adminCommon.inspect")}
                    </button>
                    <button
                      type="button"
                      onClick={() => { setActiveMenuId(null); onEdit(event); }}
                      className="w-full px-3 py-1.5 text-left text-[#1E281C] dark:text-[#ECE9DD] hover:bg-black/5 flex items-center gap-2"
                    >
                      <Edit3 className="w-3.5 h-3.5" /> {t("adminCommon.edit")}
                    </button>
                    <button
                      type="button"
                      onClick={() => { setActiveMenuId(null); onDelete(event.id); }}
                      className="w-full px-3 py-1.5 text-left text-red-600 hover:bg-red-50 flex items-center gap-2"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> {t("adminCommon.delete")}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
