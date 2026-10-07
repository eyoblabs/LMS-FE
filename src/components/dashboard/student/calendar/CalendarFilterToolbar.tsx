"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useStudentCalendarStore } from "@/stores/student/useStudentCalendarStore";
import { getEthMonthNames, formatGeez } from "@/lib/calendar/kenatCalendarAdapter";
import { CalendarFilterType } from "@/types/student/calendar";

const FILTER_ITEMS: { key: CalendarFilterType; label: string }[] = [
  { key: "all", label: "All Events" },
  { key: "class", label: "Live Classes" },
  { key: "assignment", label: "Assignments" },
  { key: "assessment", label: "Exams" },
  { key: "holiday", label: "Feasts & Holidays" },
];

export function CalendarFilterToolbar() {
  const {
    selectedYear,
    selectedMonth,
    useGeezNumerals,
    activeFilter,
    nextMonth,
    prevMonth,
    toggleGeezNumerals,
    setFilter,
  } = useStudentCalendarStore();

  const monthNames = getEthMonthNames(selectedMonth);

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-[#182015] border border-[#E8E6DC] dark:border-[#2A3624] shadow-2xs">
      {/* Month Navigation & Title */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={prevMonth}
            className="w-8 h-8 rounded-xl border border-[#E3DFD2] dark:border-[#33422D] flex items-center justify-center text-[#55634F] dark:text-[#A7BFA0] hover:bg-[#F5F2E9] dark:hover:bg-[#253120] transition-colors cursor-pointer"
            aria-label="Previous Month"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={nextMonth}
            className="w-8 h-8 rounded-xl border border-[#E3DFD2] dark:border-[#33422D] flex items-center justify-center text-[#55634F] dark:text-[#A7BFA0] hover:bg-[#F5F2E9] dark:hover:bg-[#253120] transition-colors cursor-pointer"
            aria-label="Next Month"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div>
          <h2 className="text-lg sm:text-xl font-extrabold text-[#1E231B] dark:text-[#F3F5EE] tracking-tight">
            {monthNames.amharic} ({monthNames.english}) {useGeezNumerals ? formatGeez(selectedYear) : selectedYear}
          </h2>
        </div>
      </div>

      {/* Controls: Ge'ez Numeral Toggle + Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={toggleGeezNumerals}
          className={`px-3 py-1 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
            useGeezNumerals
              ? "bg-[#30402C] text-[#D9A441] border-[#30402C]"
              : "bg-[#F7F5EE] dark:bg-[#222C1D] text-[#55634F] dark:text-[#B2CDB0] border-[#E3DFD2] dark:border-[#33422D]"
          }`}
          title="Toggle Ethiopic / Arabic Numerals"
        >
          {useGeezNumerals ? "ፊደል (፩ ፪ ፫)" : "ቁጥር (1 2 3)"}
        </button>

        <div className="flex flex-wrap gap-1 bg-[#F4F1E8] dark:bg-[#1E261B] p-1 rounded-xl border border-[#E5E1D3] dark:border-[#2F3A2B]">
          {FILTER_ITEMS.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setFilter(item.key)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeFilter === item.key
                  ? "bg-white dark:bg-[#2B3724] text-[#222E1E] dark:text-[#F3F5EE] shadow-2xs"
                  : "text-[#6B7563] dark:text-[#9DA994] hover:text-[#222E1E] dark:hover:text-[#F3F5EE]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
