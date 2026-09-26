"use client";

import React from "react";
import { Search, Calendar as CalendarIcon, List, Plus } from "lucide-react";
import { CalendarEventType } from "@/types/admin/calendar";
import { useI18n, type TranslationKey } from "@/i18n";

interface AcademicCalendarToolbarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  typeFilter: "All" | CalendarEventType;
  onTypeFilterChange: (f: "All" | CalendarEventType) => void;
  viewMode: "timeline" | "table";
  onViewModeChange: (v: "timeline" | "table") => void;
  onAddEvent: () => void;
}

const EVENT_TABS: ("All" | CalendarEventType)[] = [
  "All",
  "Academic",
  "Holiday",
  "Exam",
  "Admission",
];

const EVENT_TAB_KEY: Record<"All" | CalendarEventType, TranslationKey> = {
  All: "adminCommon.all",
  Academic: "adminAcademicCalendar.typeAcademic",
  Holiday: "adminAcademicCalendar.typeHoliday",
  Exam: "adminAcademicCalendar.typeExam",
  Admission: "adminAcademicCalendar.typeAdmission",
  Semester: "adminAcademicCalendar.typeSemester",
  Graduation: "adminAcademicCalendar.typeGraduation",
};

export function AcademicCalendarToolbar({
  searchQuery,
  onSearchChange,
  typeFilter,
  onTypeFilterChange,
  viewMode,
  onViewModeChange,
  onAddEvent,
}: AcademicCalendarToolbarProps) {
  const { t } = useI18n();

  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 bg-white dark:bg-[#1A2217] rounded-2xl border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs font-manrope">
      <div className="relative flex-1 max-w-sm">
        <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#7A8272]" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={t("adminAcademicCalendar.searchPlaceholder")}
          className="w-full pl-9 pr-3 py-1.5 bg-[#F6F5F0] dark:bg-[#222E1E] border border-[#E0DED4] dark:border-[#2F3D28] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-1 focus:ring-[#30402C]"
        />
      </div>

      <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap justify-between sm:justify-end">
        <div className="flex items-center gap-1 bg-[#F6F5F0] dark:bg-[#222E1E] p-1 rounded-xl overflow-x-auto max-w-full">
          {EVENT_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => onTypeFilterChange(tab)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                typeFilter === tab
                  ? "bg-white dark:bg-[#1A2217] text-[#1E281C] dark:text-[#ECE9DD] shadow-xs"
                  : "text-[#7A8272] hover:text-[#1E281C] dark:hover:text-[#ECE9DD]"
              }`}
            >
              {t(EVENT_TAB_KEY[tab])}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 bg-[#F6F5F0] dark:bg-[#222E1E] p-1 rounded-xl shrink-0">
          <button
            type="button"
            onClick={() => onViewModeChange("timeline")}
            title={t("adminAcademicCalendar.timelineView")}
            aria-label={t("adminAcademicCalendar.timelineView")}
            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
              viewMode === "timeline"
                ? "bg-white dark:bg-[#1A2217] text-[#1E281C] dark:text-[#ECE9DD] shadow-xs"
                : "text-[#7A8272] hover:text-[#1E281C]"
            }`}
          >
            <CalendarIcon className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange("table")}
            title={t("adminCourses.tableView")}
            aria-label={t("adminCourses.tableView")}
            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
              viewMode === "table"
                ? "bg-white dark:bg-[#1A2217] text-[#1E281C] dark:text-[#ECE9DD] shadow-xs"
                : "text-[#7A8272] hover:text-[#1E281C]"
            }`}
          >
            <List className="w-3.5 h-3.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={onAddEvent}
          className="px-4 py-2 bg-[#30402C] hover:bg-[#3D5238] text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          {t("adminAcademicCalendar.scheduleEvent")}
        </button>
      </div>
    </div>
  );
}
