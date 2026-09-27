"use client";

import React from "react";
import { Search, LayoutGrid, List } from "lucide-react";
import { CurriculumStatus } from "@/types/admin/academics";
import { cn } from "@/lib/utils";
import { useI18n, CURRICULUM_LIFECYCLE_FILTER_KEY } from "@/i18n";

interface CurriculumToolbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  programFilter: string;
  onProgramFilterChange: (prog: string) => void;
  yearFilter: number | "All";
  onYearFilterChange: (year: number | "All") => void;
  statusFilter: CurriculumStatus | "All";
  onStatusFilterChange: (status: CurriculumStatus | "All") => void;
  viewMode: "grid" | "table";
  onViewModeChange: (mode: "grid" | "table") => void;
  programsList: { id: string; name: string }[];
}

const STATUS_OPTIONS: (CurriculumStatus | "All")[] = ["All", "Active", "Draft", "Review", "Archived"];
const YEAR_OPTIONS: (number | "All")[] = ["All", 1, 2, 3, 4];

export function CurriculumToolbar({
  searchQuery,
  onSearchChange,
  programFilter,
  onProgramFilterChange,
  yearFilter,
  onYearFilterChange,
  statusFilter,
  onStatusFilterChange,
  viewMode,
  onViewModeChange,
  programsList,
}: CurriculumToolbarProps) {
  const { t } = useI18n();

  return (
    <div className="p-4 rounded-2xl bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs space-y-3 font-manrope">
      {/* Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 text-[#7B8272] absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={t("adminCurriculum.searchPlaceholder")}
          className="w-full pl-10 pr-4 py-2 bg-[#FAF9F5] dark:bg-[#182015] border border-[#E0DED4] dark:border-[#2A3424] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] placeholder:text-[#9DA694] focus:outline-hidden focus:border-[#40572D] transition-colors"
        />
      </div>

      {/* Filter Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        {/* Program Filter Tabs */}
        <div className="flex flex-wrap gap-1.5 overflow-x-auto pb-1 max-w-2xl">
          <button
            type="button"
            onClick={() => onProgramFilterChange("All")}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer",
              programFilter === "All"
                ? "bg-[#283C25] text-white"
                : "bg-[#F4F3ED] dark:bg-[#20271C] text-[#555C4D] dark:text-[#B9C2AF] hover:bg-black/5 dark:hover:bg-white/5"
            )}
          >
            {t("adminCurriculum.allTracks")}
          </button>
          {programsList.map((prog) => (
            <button
              key={prog.id}
              type="button"
              onClick={() => onProgramFilterChange(prog.id)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer truncate max-w-[200px]",
                programFilter === prog.id
                  ? "bg-[#283C25] text-white"
                  : "bg-[#F4F3ED] dark:bg-[#20271C] text-[#555C4D] dark:text-[#B9C2AF] hover:bg-black/5 dark:hover:bg-white/5"
              )}
              title={prog.name}
            >
              {prog.name.split("—")[0].trim()}
            </button>
          ))}
        </div>

        {/* Dropdowns & View Toggle */}
        <div className="flex items-center gap-2">
          {/* Year Filter */}
          <select
            value={yearFilter}
            onChange={(e) =>
              onYearFilterChange(e.target.value === "All" ? "All" : Number(e.target.value))
            }
            className="px-3 py-1.5 bg-[#FAF9F5] dark:bg-[#182015] border border-[#E0DED4] dark:border-[#2A3424] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden cursor-pointer"
          >
            {YEAR_OPTIONS.map((yr) => (
              <option key={yr} value={yr}>
                {yr === "All"
                  ? t("adminCurriculum.allYears")
                  : t("adminCurriculum.yearOption", { n: yr })}
              </option>
            ))}
          </select>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => onStatusFilterChange(e.target.value as CurriculumStatus | "All")}
            className="px-3 py-1.5 bg-[#FAF9F5] dark:bg-[#182015] border border-[#E0DED4] dark:border-[#2A3424] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden cursor-pointer"
          >
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {t(CURRICULUM_LIFECYCLE_FILTER_KEY[s])}
              </option>
            ))}
          </select>

          {/* Grid / Table View Toggle */}
          <div className="flex items-center p-0.5 bg-[#FAF9F5] dark:bg-[#182015] border border-[#E0DED4] dark:border-[#2A3424] rounded-xl">
            <button
              type="button"
              onClick={() => onViewModeChange("grid")}
              className={cn(
                "p-1.5 rounded-lg transition-colors cursor-pointer",
                viewMode === "grid"
                  ? "bg-white dark:bg-[#283C25] text-[#292907] dark:text-[#ECE9DD] shadow-xs"
                  : "text-[#7B8272] hover:text-[#292907]"
              )}
              title={t("adminCurriculum.gridView")}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange("table")}
              className={cn(
                "p-1.5 rounded-lg transition-colors cursor-pointer",
                viewMode === "table"
                  ? "bg-white dark:bg-[#283C25] text-[#292907] dark:text-[#ECE9DD] shadow-xs"
                  : "text-[#7B8272] hover:text-[#292907]"
              )}
              title={t("adminCurriculum.tableView")}
            >
              <List className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
