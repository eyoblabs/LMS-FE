"use client";

import { useMemo } from "react";
import Link from "next/link";
import { Video, FileText, CheckSquare, Sparkles, Clock, ArrowRight } from "lucide-react";
import { useStudentCalendarStore } from "@/stores/student/useStudentCalendarStore";
import { getEthMonthNames, formatGeez } from "@/lib/calendar/kenatCalendarAdapter";
import { getHolidaysInMonth } from "@/lib/calendar/kenatCalendarAdapter";

export function CalendarDayAgenda() {
  const { selectedDate, useGeezNumerals, events } = useStudentCalendarStore();
  const monthNames = getEthMonthNames(selectedDate.month);

  const dayEvents = useMemo(() => {
    return events.filter((e) => {
      if (!e.ethiopianDate) return false;
      return (
        e.ethiopianDate.year === selectedDate.year &&
        e.ethiopianDate.month === selectedDate.month &&
        e.ethiopianDate.day === selectedDate.day
      );
    });
  }, [events, selectedDate]);

  const holidays = useMemo(() => {
    const list = getHolidaysInMonth(selectedDate.year, selectedDate.month);
    return list.filter(
      (h: { ethiopian: { day: number } }) => h.ethiopian.day === selectedDate.day
    );
  }, [selectedDate]);

  const dayNum = useGeezNumerals ? formatGeez(selectedDate.day) : selectedDate.day;

  return (
    <div className="p-5 rounded-2xl bg-white dark:bg-[#182015] border border-[#E8E6DC] dark:border-[#2A3624] shadow-2xs space-y-4">
      {/* Header */}
      <div className="border-b border-[#EFECE2] dark:border-[#283322] pb-3">
        <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7563] dark:text-[#9DA994]">
          Day Schedule
        </span>
        <h3 className="text-lg font-bold text-[#1E231B] dark:text-[#F3F5EE] mt-0.5">
          {monthNames.amharic} {dayNum}, {selectedDate.year} ዓ.ም
        </h3>
        <p className="text-xs text-[#7A8373] dark:text-[#9EA896]">
          {monthNames.english} {selectedDate.day}
        </p>
      </div>

      {/* Liturgical Feast Card if present */}
      {holidays.length > 0 && (
        <div className="p-3.5 rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800/60 space-y-1.5">
          <div className="flex items-center gap-2 text-purple-800 dark:text-purple-300">
            <Sparkles className="w-4 h-4 shrink-0 text-purple-600 dark:text-purple-400" />
            <h4 className="text-xs font-bold">{holidays[0].name}</h4>
          </div>
          {holidays[0].description && (
            <p className="text-[11px] text-purple-900/80 dark:text-purple-200/80 leading-relaxed">
              {holidays[0].description}
            </p>
          )}
        </div>
      )}

      {/* Day LMS Events List */}
      {dayEvents.length === 0 ? (
        <div className="py-8 text-center text-xs text-[#7A8373] dark:text-[#9EA896] space-y-1">
          <p className="font-semibold text-[#30402C] dark:text-[#A7DB98]">
            No academic deadlines
          </p>
          <p className="text-[11px]">Free day for self-study and review.</p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {dayEvents.map((evt) => (
            <div
              key={evt.id}
              className="p-3 rounded-xl border border-[#EBE8DC] dark:border-[#2C3826] bg-[#FAF9F4] dark:bg-[#1D251A] space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  {evt.type === "class" && (
                    <Video className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  )}
                  {evt.type === "assignment" && (
                    <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                  )}
                  {evt.type === "assessment" && (
                    <CheckSquare className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                  )}
                  <h5 className="text-xs font-bold text-[#1E231B] dark:text-[#F3F5EE]">
                    {evt.title}
                  </h5>
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] text-[#717A6A] dark:text-[#9DA795]">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {evt.timeLabel}
                </span>
                {evt.courseTitle && <span>{evt.courseTitle}</span>}
              </div>

              {evt.linkHref && (
                <Link
                  href={evt.linkHref}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#30402C] dark:text-[#A7DB98] hover:underline pt-0.5"
                >
                  <span>Open Details</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
