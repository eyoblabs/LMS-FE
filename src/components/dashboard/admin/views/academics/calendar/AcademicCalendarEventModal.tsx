"use client";

import React, { useState } from "react";
import { X, CalendarDays, Save } from "lucide-react";
import {
  AcademicCalendarEvent,
  CreateCalendarEventPayload,
  CalendarEventType,
  CalendarEventScope,
  CalendarEventPriority,
} from "@/types/admin/calendar";
import { useI18n } from "@/i18n";
import {
  ADMIN_CALENDAR_EVENT_TYPE_KEY,
  ADMIN_CALENDAR_PRIORITY_KEY,
  ADMIN_CALENDAR_SCOPE_KEY,
  ADMIN_CALENDAR_SEMESTER_KEY,
} from "./calendarEventKeys";

interface AcademicCalendarEventModalProps {
  event: AcademicCalendarEvent | null;
  onSave: (payload: CreateCalendarEventPayload) => void;
  onCancel: () => void;
}

export function AcademicCalendarEventModal({ event, onSave, onCancel }: AcademicCalendarEventModalProps) {
  const { t } = useI18n();
  const [title, setTitle] = useState(event?.title || "");
  const [titleAmharic, setTitleAmharic] = useState(event?.titleAmharic || "");
  const [eventType, setEventType] = useState<CalendarEventType>(event?.eventType || "Academic");
  const [startDate, setStartDate] = useState(event?.startDate || "");
  const [endDate, setEndDate] = useState(event?.endDate || "");
  const [ethiopianStartDate, setEthiopianStartDate] = useState(event?.ethiopianStartDate || "");
  const [semester, setSemester] = useState<"Semester I" | "Semester II" | "Summer Kiremt" | "Annual">(event?.semester || "Semester I");
  const [description, setDescription] = useState(event?.description || "");
  const [scope, setScope] = useState<CalendarEventScope>(event?.scope || "All");
  const [priority, setPriority] = useState<CalendarEventPriority>(event?.priority || "Normal");
  const [isPublicHoliday, setIsPublicHoliday] = useState(event ? event.isPublicHoliday : false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !startDate) return;
    onSave({
      title: title.trim(),
      titleAmharic: titleAmharic.trim() || undefined,
      eventType,
      startDate,
      endDate: endDate.trim() || undefined,
      ethiopianStartDate: ethiopianStartDate.trim() || undefined,
      semester,
      description: description.trim() || undefined,
      scope,
      priority,
      isPublicHoliday,
      status: "Scheduled",
    });
  };

  const inputClass =
    "w-full px-3 py-2 bg-[#F6F5F0] dark:bg-[#222E1E] border border-[#E0DED4] dark:border-[#2F3D28] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-1 focus:ring-[#30402C]";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs font-manrope">
      <div className="bg-white dark:bg-[#1C2618] border border-[#E8E6DC] dark:border-[#2D3A26] rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between p-5 border-b border-[#EBE8DC] dark:border-[#2C3826]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#EAF1E7] dark:bg-[#253520] text-[#2C5228] dark:text-[#A9DEA5]">
              <CalendarDays className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD]">
                {event
                  ? t("adminAcademicCalendar.formEditTitle")
                  : t("adminAcademicCalendar.formAddTitle")}
              </h3>
              <p className="text-xs text-[#7A8272] dark:text-[#9DA694]">
                {t("adminAcademicCalendar.formSubtitle")}
              </p>
            </div>
          </div>
          <button type="button" onClick={onCancel} className="p-1.5 rounded-lg text-[#7A8272] hover:bg-black/5 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-3 overflow-y-auto flex-1">
          <div>
            <label className="block text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] mb-1">{t("adminAcademicCalendar.labelEventTitle")}</label>
            <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder={t("adminAcademicCalendar.phEventTitle")} className={inputClass} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] mb-1">{t("adminAcademicCalendar.labelTitleAm")}</label>
              <input type="text" value={titleAmharic} onChange={(e) => setTitleAmharic(e.target.value)} placeholder={t("adminAcademicCalendar.phTitleAm")} className={inputClass} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] mb-1">{t("adminAcademicCalendar.labelEventCategory")}</label>
              <select value={eventType} onChange={(e) => setEventType(e.target.value as CalendarEventType)} className={inputClass}>
                <option value="Academic">{t(ADMIN_CALENDAR_EVENT_TYPE_KEY.Academic)}</option>
                <option value="Holiday">{t("adminAcademicCalendar.optLiturgicalFeast")}</option>
                <option value="Exam">{t("adminAcademicCalendar.optExamCycle")}</option>
                <option value="Admission">{t("adminAcademicCalendar.optAdmissionReg")}</option>
                <option value="Graduation">{t("adminAcademicCalendar.optGraduationOrdination")}</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] mb-1">{t("adminAcademicCalendar.labelStartDate")}</label>
              <input type="date" required value={startDate} onChange={(e) => setStartDate(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] mb-1">{t("adminAcademicCalendar.labelEndDate")}</label>
              <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className={inputClass} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] mb-1">{t("adminAcademicCalendar.labelEthiopianDate")}</label>
              <input type="text" value={ethiopianStartDate} onChange={(e) => setEthiopianStartDate(e.target.value)} placeholder={t("adminAcademicCalendar.phEthiopianDate")} className={inputClass} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] mb-1">{t("adminAcademicCalendar.labelTerm")}</label>
              <select value={semester} onChange={(e) => setSemester(e.target.value as "Semester I" | "Semester II" | "Summer Kiremt" | "Annual")} className={inputClass}>
                <option value="Semester I">{t(ADMIN_CALENDAR_SEMESTER_KEY["Semester I"])}</option>
                <option value="Semester II">{t(ADMIN_CALENDAR_SEMESTER_KEY["Semester II"])}</option>
                <option value="Summer Kiremt">{t(ADMIN_CALENDAR_SEMESTER_KEY["Summer Kiremt"])}</option>
                <option value="Annual">{t(ADMIN_CALENDAR_SEMESTER_KEY.Annual)}</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] mb-1">{t("adminAcademicCalendar.labelDescription")}</label>
            <textarea rows={2.5} value={description} onChange={(e) => setDescription(e.target.value)} placeholder={t("adminAcademicCalendar.phDescription")} className={inputClass} />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] mb-1">{t("adminAcademicCalendar.labelScope")}</label>
              <select value={scope} onChange={(e) => setScope(e.target.value as CalendarEventScope)} className={inputClass}>
                <option value="All">{t(ADMIN_CALENDAR_SCOPE_KEY.All)}</option>
                <option value="Seminary">{t(ADMIN_CALENDAR_SCOPE_KEY.Seminary)}</option>
                <option value="Undergraduate">{t(ADMIN_CALENDAR_SCOPE_KEY.Undergraduate)}</option>
                <option value="Public">{t(ADMIN_CALENDAR_SCOPE_KEY.Public)}</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] mb-1">{t("adminAcademicCalendar.labelPriority")}</label>
              <select value={priority} onChange={(e) => setPriority(e.target.value as CalendarEventPriority)} className={inputClass}>
                <option value="High">{t(ADMIN_CALENDAR_PRIORITY_KEY.High)}</option>
                <option value="Normal">{t(ADMIN_CALENDAR_PRIORITY_KEY.Normal)}</option>
                <option value="Low">{t(ADMIN_CALENDAR_PRIORITY_KEY.Low)}</option>
              </select>
            </div>
            <div className="flex items-center pt-5">
              <label className="flex items-center gap-2 text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] cursor-pointer">
                <input type="checkbox" checked={isPublicHoliday} onChange={(e) => setIsPublicHoliday(e.target.checked)} className="rounded text-[#30402C]" />
                {t("adminAcademicCalendar.labelPublicRecess")}
              </label>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#EBE8DC] dark:border-[#2C3826]">
            <button type="button" onClick={onCancel} className="px-3.5 py-2 text-xs font-semibold text-[#7A8272] hover:text-[#1E281C] cursor-pointer">
              {t("adminCommon.cancel")}
            </button>
            <button type="submit" disabled={!title.trim() || !startDate} className="px-4 py-2 bg-[#30402C] hover:bg-[#3D5238] disabled:opacity-50 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm cursor-pointer">
              <Save className="w-3.5 h-3.5" />
              {event ? t("adminAcademicCalendar.saveMilestone") : t("adminAcademicCalendar.scheduleEvent")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
