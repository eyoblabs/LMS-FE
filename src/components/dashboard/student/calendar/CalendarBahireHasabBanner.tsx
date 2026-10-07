"use client";

import React, { useMemo } from "react";
import { Sparkles, CalendarDays } from "lucide-react";
import { useStudentCalendarStore } from "@/stores/student/useStudentCalendarStore";
import { getBahireHasabInfo } from "@/lib/calendar/kenatCalendarAdapter";

export function CalendarBahireHasabBanner() {
  const { selectedYear, goToToday } = useStudentCalendarStore();
  const summary = useMemo(() => getBahireHasabInfo(selectedYear), [selectedYear]);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 sm:p-4 rounded-2xl bg-[#F4F1E8] dark:bg-[#1E261B] border border-[#E5E1D3] dark:border-[#2F3A2B] text-xs">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-xl bg-[#30402C] text-[#D9A441] flex items-center justify-center shrink-0 shadow-2xs">
          <Sparkles className="w-4 h-4" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#1F251A] dark:text-[#EAEFE5]">
              {summary.seasonText}
            </span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#E2EBDD] dark:bg-[#283723] text-[#30402C] dark:text-[#A7DB98]">
              {selectedYear} ዓ.ም
            </span>
          </div>
          <p className="text-[11px] text-[#717869] dark:text-[#9EA895]">
            ዓመተ ዓለም: {summary.ameteAlem} · የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን የዘመን አቆጣጠር
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={goToToday}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-[#2A3426] border border-[#DDD8C8] dark:border-[#384633] text-xs font-semibold text-[#30402C] dark:text-[#C5DDBB] hover:bg-[#F9F7F1] dark:hover:bg-[#323E2E] transition-all cursor-pointer shadow-2xs"
      >
        <CalendarDays className="w-3.5 h-3.5" />
        <span>ዛሬ (Today)</span>
      </button>
    </div>
  );
}
