"use client";

import React from "react";
import { formatGeez } from "@/lib/calendar/kenatCalendarAdapter";
import { KenatDayData, StudentScheduleEvent } from "@/types/student/calendar";

interface KenatDayCellProps {
  day: KenatDayData;
  isSelected: boolean;
  useGeezNumerals: boolean;
  events: StudentScheduleEvent[];
  onSelect: () => void;
}

export function KenatDayCell({
  day,
  isSelected,
  useGeezNumerals,
  events,
  onSelect,
}: KenatDayCellProps) {
  const ethDisplay = useGeezNumerals
    ? formatGeez(day.ethiopian.day)
    : day.ethiopian.day;

  const hasHoliday = day.holidays.length > 0;
  const hasClass = events.some((e) => e.type === "class");
  const hasAssignment = events.some((e) => e.type === "assignment");
  const hasExam = events.some((e) => e.type === "assessment");

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`group relative min-h-[72px] sm:min-h-[82px] p-2 rounded-xl text-left border transition-all cursor-pointer flex flex-col justify-between ${
        isSelected
          ? "bg-[#30402C] text-white border-[#30402C] shadow-md ring-2 ring-[#D9A441]/40"
          : day.isToday
          ? "bg-[#FAF7EE] dark:bg-[#252E20] border-[#D9A441] text-[#1E231B] dark:text-[#F3F5EE] shadow-2xs"
          : "bg-white dark:bg-[#1C2318] border-[#ECE9DE] dark:border-[#2C3727] hover:border-[#CBD3C5] dark:hover:border-[#3E4F37] text-[#292E23] dark:text-[#E4E9DE]"
      }`}
    >
      {/* Top Row: Ethiopian Day & Gregorian Day */}
      <div className="flex items-center justify-between">
        <span
          className={`text-sm sm:text-base font-bold ${
            isSelected
              ? "text-white"
              : day.isToday
              ? "text-[#30402C] dark:text-[#A7DB98]"
              : "text-[#1F251A] dark:text-[#ECEFE7]"
          }`}
        >
          {ethDisplay}
        </span>

        <span
          className={`text-[10px] font-medium opacity-60 ${
            isSelected ? "text-white/80" : "text-[#757D6E] dark:text-[#9BA593]"
          }`}
          title={`Gregorian: ${day.gregorian.month}/${day.gregorian.day}`}
        >
          {day.gregorian.day}
        </span>
      </div>

      {/* Middle Row: Holiday Pill / Name if present */}
      {hasHoliday && (
        <div className="my-0.5 truncate">
          <span
            className={`inline-block truncate max-w-full text-[9px] font-bold px-1.5 py-0.5 rounded ${
              isSelected
                ? "bg-white/20 text-white"
                : "bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300"
            }`}
          >
            {day.holidays[0]?.name || "በዓል"}
          </span>
        </div>
      )}

      {/* Bottom Row: Event Dots */}
      <div className="flex items-center gap-1 mt-auto pt-1">
        {hasClass && (
          <span
            className="w-1.5 h-1.5 rounded-full bg-emerald-500"
            title="Live Class"
          />
        )}
        {hasAssignment && (
          <span
            className="w-1.5 h-1.5 rounded-full bg-blue-500"
            title="Assignment Due"
          />
        )}
        {hasExam && (
          <span
            className="w-1.5 h-1.5 rounded-full bg-amber-500"
            title="Assessment / Exam"
          />
        )}
        {hasHoliday && !hasClass && !hasAssignment && !hasExam && (
          <span
            className="w-1.5 h-1.5 rounded-full bg-purple-500"
            title="Liturgical Feast"
          />
        )}
      </div>
    </button>
  );
}
