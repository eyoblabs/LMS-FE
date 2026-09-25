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

interface AcademicCalendarEventModalProps {
  event: AcademicCalendarEvent | null;
  onSave: (payload: CreateCalendarEventPayload) => void;
  onCancel: () => void;
}

export function AcademicCalendarEventModal({ event, onSave, onCancel }: AcademicCalendarEventModalProps) {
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
                {event ? "Edit Calendar Milestone" : "Schedule Academic Event"}
              </h3>
              <p className="text-xs text-[#7A8272] dark:text-[#9DA694]">Dual calendar date and scope settings</p>
            </div>
          </div>
          <button type="button" onClick={onCancel} className="p-1.5 rounded-lg text-[#7A8272] hover:bg-black/5 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-3 overflow-y-auto flex-1">
          <div>
            <label className="block text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] mb-1">Event Title *</label>
            <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Feast of Meskel Liturgical Recess" className={inputClass} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] mb-1">Title (Amharic)</label>
              <input type="text" value={titleAmharic} onChange={(e) => setTitleAmharic(e.target.value)} placeholder="e.g. የደመራ እና የመስቀል በዓል" className={inputClass} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] mb-1">Event Category</label>
              <select value={eventType} onChange={(e) => setEventType(e.target.value as CalendarEventType)} className={inputClass}>
                <option value="Academic">Academic Term</option>
                <option value="Holiday">Liturgical Feast / Holiday</option>
                <option value="Exam">Examination Cycle</option>
                <option value="Admission">Admission / Registration</option>
                <option value="Graduation">Graduation / Ordination</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] mb-1">Start Date (G.C.) *</label>
              <input type="date" required value={startDate} onChange={(e) => setStartDate(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] mb-1">End Date (G.C.)</label>
              <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className={inputClass} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] mb-1">Ethiopian Date (E.C.)</label>
              <input type="text" value={ethiopianStartDate} onChange={(e) => setEthiopianStartDate(e.target.value)} placeholder="e.g. መስከረም 17, 2019" className={inputClass} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] mb-1">Term / Semester</label>
              <select value={semester} onChange={(e) => setSemester(e.target.value as "Semester I" | "Semester II" | "Summer Kiremt" | "Annual")} className={inputClass}>
                <option value="Semester I">Semester I</option>
                <option value="Semester II">Semester II</option>
                <option value="Summer Kiremt">Summer Kiremt</option>
                <option value="Annual">Annual</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] mb-1">Description</label>
            <textarea rows={2.5} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Institutional instructions, office closures, exam guidelines..." className={inputClass} />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] mb-1">Scope</label>
              <select value={scope} onChange={(e) => setScope(e.target.value as CalendarEventScope)} className={inputClass}>
                <option value="All">All Cohorts</option>
                <option value="Seminary">Seminary Only</option>
                <option value="Undergraduate">Undergraduate</option>
                <option value="Public">Public Audits</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] mb-1">Priority</label>
              <select value={priority} onChange={(e) => setPriority(e.target.value as CalendarEventPriority)} className={inputClass}>
                <option value="High">High</option>
                <option value="Normal">Normal</option>
                <option value="Low">Low</option>
              </select>
            </div>
            <div className="flex items-center pt-5">
              <label className="flex items-center gap-2 text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] cursor-pointer">
                <input type="checkbox" checked={isPublicHoliday} onChange={(e) => setIsPublicHoliday(e.target.checked)} className="rounded text-[#30402C]" />
                Public Recess
              </label>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#EBE8DC] dark:border-[#2C3826]">
            <button type="button" onClick={onCancel} className="px-3.5 py-2 text-xs font-semibold text-[#7A8272] hover:text-[#1E281C] cursor-pointer">
              Cancel
            </button>
            <button type="submit" disabled={!title.trim() || !startDate} className="px-4 py-2 bg-[#30402C] hover:bg-[#3D5238] disabled:opacity-50 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm cursor-pointer">
              <Save className="w-3.5 h-3.5" />
              {event ? "Save Milestone" : "Schedule Event"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
