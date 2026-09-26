"use client";

import React from "react";
import { Search, LayoutGrid, List, Plus } from "lucide-react";
import { CourseDeliveryMode } from "@/types/admin/courseType";
import { useI18n, type TranslationKey } from "@/i18n";

interface CourseTypeToolbarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  deliveryFilter: "All" | CourseDeliveryMode;
  onDeliveryFilterChange: (f: "All" | CourseDeliveryMode) => void;
  viewMode: "grid" | "table";
  onViewModeChange: (v: "grid" | "table") => void;
  onAddCourseType: () => void;
}

type DeliveryFilter = "All" | CourseDeliveryMode;

/** Filter pills keep the stable enum ids; only their labels are translated. */
const DELIVERY_FILTER_KEY: Record<DeliveryFilter, TranslationKey> = {
  All: "adminCommon.all",
  Live: "adminCourseTypes.modeLive",
  "Self-Paced": "adminStatus.selfPaced",
  Hybrid: "adminCourseTypes.modeHybrid",
  "Traditional Gubaye": "adminCourseTypes.modeTraditionalGubaye",
  Audit: "adminCourseTypes.modeAudit",
};

const MODES: DeliveryFilter[] = ["All", "Live", "Self-Paced", "Hybrid", "Traditional Gubaye", "Audit"];

export function CourseTypeToolbar({
  searchQuery,
  onSearchChange,
  deliveryFilter,
  onDeliveryFilterChange,
  viewMode,
  onViewModeChange,
  onAddCourseType,
}: CourseTypeToolbarProps) {
  const { t } = useI18n();

  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 bg-white dark:bg-[#1A2217] rounded-2xl border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs font-manrope">
      <div className="relative flex-1 max-w-sm">
        <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#7A8272]" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={t("adminCourseTypes.searchPlaceholder")}
          className="w-full pl-9 pr-3 py-1.5 bg-[#F6F5F0] dark:bg-[#222E1E] border border-[#E0DED4] dark:border-[#2F3D28] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-1 focus:ring-[#30402C]"
        />
      </div>

      <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap justify-between sm:justify-end">
        <div className="flex items-center gap-1 bg-[#F6F5F0] dark:bg-[#222E1E] p-1 rounded-xl overflow-x-auto max-w-full">
          {MODES.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => onDeliveryFilterChange(tab)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                deliveryFilter === tab
                  ? "bg-white dark:bg-[#1A2217] text-[#1E281C] dark:text-[#ECE9DD] shadow-xs"
                  : "text-[#7A8272] hover:text-[#1E281C] dark:hover:text-[#ECE9DD]"
              }`}
            >
              {t(DELIVERY_FILTER_KEY[tab])}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 bg-[#F6F5F0] dark:bg-[#222E1E] p-1 rounded-xl shrink-0">
          <button
            type="button"
            onClick={() => onViewModeChange("grid")}
            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
              viewMode === "grid"
                ? "bg-white dark:bg-[#1A2217] text-[#1E281C] dark:text-[#ECE9DD] shadow-xs"
                : "text-[#7A8272] hover:text-[#1E281C]"
            }`}
            title={t("adminCourses.gridView")}
            aria-label={t("adminCourses.gridView")}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange("table")}
            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
              viewMode === "table"
                ? "bg-white dark:bg-[#1A2217] text-[#1E281C] dark:text-[#ECE9DD] shadow-xs"
                : "text-[#7A8272] hover:text-[#1E281C]"
            }`}
            title={t("adminCourses.tableView")}
            aria-label={t("adminCourses.tableView")}
          >
            <List className="w-3.5 h-3.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={onAddCourseType}
          className="px-4 py-2 bg-[#30402C] hover:bg-[#3D5238] text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          {t("adminCourseTypes.addType")}
        </button>
      </div>
    </div>
  );
}
