"use client";

import React, { useMemo } from "react";
import { useStudentCalendarStore } from "@/stores/student/useStudentCalendarStore";
import { generateKenatMonthGrid } from "@/lib/calendar/kenatCalendarAdapter";
import { KenatDayCell } from "./KenatDayCell";
import { StudentScheduleEvent } from "@/types/student/calendar";

export function KenatMonthGrid() {
  const {
    selectedYear,
    selectedMonth,
    selectedDate,
    useGeezNumerals,
    activeFilter,
    events,
    selectDate,
  } = useStudentCalendarStore();

  const gridData = useMemo(
    () => generateKenatMonthGrid(selectedYear, selectedMonth),
    [selectedYear, selectedMonth]
  );

  const filterMatches = (e: StudentScheduleEvent) => {
    if (activeFilter === "all") return true;
    return e.type === activeFilter;
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-white dark:bg-[#182015] border border-[#E8E6DC] dark:border-[#2A3624] shadow-2xs space-y-3">
      {/* 7-column Weekday Headers */}
      <div className="grid grid-cols-7 gap-1.5 sm:gap-2 text-center">
        {gridData.headers.map((h, i) => (
          <div
            key={i}
            className="py-1.5 text-xs font-bold text-[#6D7765] dark:text-[#9EA896]"
          >
            {h}
          </div>
        ))}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
        {gridData.days.map((day, idx) => {
          if (!day) {
            return (
              <div
                key={`empty-${idx}`}
                className="min-h-[72px] sm:min-h-[82px] rounded-xl bg-[#FAF9F5]/40 dark:bg-[#161D13]/40 border border-transparent"
              />
            );
          }

          const isSelected =
            selectedDate.year === day.ethiopian.year &&
            selectedDate.month === day.ethiopian.month &&
            selectedDate.day === day.ethiopian.day;

          const dayEvents = events
            .filter((e) => {
              if (!e.ethiopianDate) return false;
              return (
                e.ethiopianDate.year === day.ethiopian.year &&
                e.ethiopianDate.month === day.ethiopian.month &&
                e.ethiopianDate.day === day.ethiopian.day
              );
            })
            .filter(filterMatches);

          return (
            <KenatDayCell
              key={`day-${day.ethiopian.day}`}
              day={day}
              isSelected={isSelected}
              useGeezNumerals={useGeezNumerals}
              events={dayEvents}
              onSelect={() =>
                selectDate({
                  year: day.ethiopian.year,
                  month: day.ethiopian.month,
                  day: day.ethiopian.day,
                })
              }
            />
          );
        })}
      </div>
    </div>
  );
}
