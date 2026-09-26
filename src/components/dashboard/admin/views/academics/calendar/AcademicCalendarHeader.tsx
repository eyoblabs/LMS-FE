"use client";

import React from "react";
import { RefreshCw, Download, CalendarDays, Globe } from "lucide-react";
import { useI18n } from "@/i18n";

interface AcademicCalendarHeaderProps {
  currentYear: string;
  calendarFormat: "ethiopian" | "gregorian";
  isLoading: boolean;
  onRefresh: () => void;
  onExport: () => void;
  onToggleFormat: () => void;
}

export function AcademicCalendarHeader({
  currentYear,
  calendarFormat,
  isLoading,
  onRefresh,
  onExport,
  onToggleFormat,
}: AcademicCalendarHeaderProps) {
  const { t } = useI18n();

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-manrope">
      <div>
        <div className="flex items-center gap-2.5 mb-1">
          <div className="p-1.5 rounded-lg bg-[#EAE6DC] dark:bg-[#253320] text-[#30402C] dark:text-[#A9DEA5]">
            <CalendarDays className="w-4 h-4" />
          </div>
          <h2 className="text-2xl font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD]">
            {t("adminNav.academicCalendar")}
          </h2>
          <span className="px-2 py-0.5 rounded-full bg-[#EAE6DC] dark:bg-[#253320] text-[#292907] dark:text-[#ECE9DD] text-[11px] font-semibold">
            {currentYear}
          </span>
        </div>
        <p className="text-xs text-[#7A8272] dark:text-[#9DA694]">
          {t("adminAcademicCalendar.subtitle")}
        </p>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onToggleFormat}
          className="px-3 py-2 bg-[#F6F5F0] dark:bg-[#222E1E] border border-[#E0DED4] dark:border-[#2F3D28] text-[#1E281C] dark:text-[#ECE9DD] rounded-xl text-xs font-semibold hover:bg-black/5 flex items-center gap-1.5 cursor-pointer shadow-xs"
        >
          <Globe className="w-3.5 h-3.5 text-[#30402C] dark:text-[#A9DEA5]" />
          <span>
            {t(
              calendarFormat === "ethiopian"
                ? "adminAcademicCalendar.formatEthiopian"
                : "adminAcademicCalendar.formatGregorian"
            )}
          </span>
        </button>

        <button
          type="button"
          onClick={onRefresh}
          disabled={isLoading}
          className="px-3 py-2 bg-white dark:bg-[#1A2217] border border-[#E0DED4] dark:border-[#2C3826] text-[#292907] dark:text-[#ECE9DD] rounded-xl text-xs font-semibold hover:bg-black/5 transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-[#7B8272] ${isLoading ? "animate-spin" : ""}`} />
          {t("adminCommon.refresh")}
        </button>

        <button
          type="button"
          onClick={onExport}
          className="px-3.5 py-2 bg-white dark:bg-[#1A2217] border border-[#E0DED4] dark:border-[#2C3826] text-[#292907] dark:text-[#ECE9DD] rounded-xl text-xs font-semibold hover:bg-black/5 transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
        >
          <Download className="w-3.5 h-3.5 text-[#7B8272]" />
          {t("adminCommon.exportCsv")}
        </button>
      </div>
    </div>
  );
}
