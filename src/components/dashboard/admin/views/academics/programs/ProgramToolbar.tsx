"use client";

import React from "react";
import { Search, LayoutGrid, List, Plus } from "lucide-react";
import { ProgramType, ProgramStatus } from "@/types/admin/academics";
import { useI18n, type TranslationKey } from "@/i18n";

interface ProgramToolbarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  typeFilter: ProgramType | "All";
  onTypeFilterChange: (t: ProgramType | "All") => void;
  statusFilter: ProgramStatus | "All";
  onStatusFilterChange: (s: ProgramStatus | "All") => void;
  viewMode: "grid" | "table";
  onViewModeChange: (m: "grid" | "table") => void;
  onNewProgram: () => void;
}

/** Filter ids stay stable so filtering never depends on translated text. */
const TYPE_OPTIONS: { id: ProgramType | "All"; labelKey: TranslationKey }[] = [
  { id: "All", labelKey: "adminPrograms.allTypes" },
  { id: "long_term", labelKey: "adminStatus.traditional" },
  { id: "diploma", labelKey: "adminPrograms.typeDiploma" },
  { id: "certificate", labelKey: "adminPrograms.typeCertificate" },
];

const STATUS_OPTIONS: { id: ProgramStatus | "All"; labelKey: TranslationKey }[] = [
  { id: "All", labelKey: "adminCourses.allStatuses" },
  { id: "Active", labelKey: "adminStatus.active" },
  { id: "Draft", labelKey: "adminStatus.draft" },
  { id: "Review", labelKey: "adminStatus.underReview" },
  { id: "Archived", labelKey: "adminStatus.archived" },
];

export function ProgramToolbar({
  searchQuery,
  onSearchChange,
  typeFilter,
  onTypeFilterChange,
  statusFilter,
  onStatusFilterChange,
  viewMode,
  onViewModeChange,
  onNewProgram,
}: ProgramToolbarProps) {
  const { t } = useI18n();
  return (
    <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3 p-3 rounded-2xl bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs font-manrope">
      <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 flex-1">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#7A8272]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t("adminPrograms.searchPlaceholder")}
            className="w-full pl-9 pr-4 py-2 bg-[#F6F5F0] dark:bg-[#20291D] border border-[#EBE8DC] dark:border-[#2C3826] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] placeholder:text-[#8D9684] focus:outline-none focus:ring-1 focus:ring-[#283C25]"
          />
        </div>

        <div className="flex items-center gap-1 overflow-x-auto">
          {TYPE_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => onTypeFilterChange(opt.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                typeFilter === opt.id
                  ? "bg-[#283C25] text-white shadow-xs"
                  : "bg-[#F6F5F0] dark:bg-[#20291D] text-[#7A8272] dark:text-[#9DA694] hover:text-[#1E281C] dark:hover:text-[#ECE9DD]"
              }`}
            >
              {t(opt.labelKey)}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2 self-end xl:self-auto">
        <select
          value={statusFilter}
          onChange={(e) => onStatusFilterChange(e.target.value as ProgramStatus | "All")}
          className="px-3 py-2 bg-[#F6F5F0] dark:bg-[#20291D] border border-[#EBE8DC] dark:border-[#2C3826] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-1 focus:ring-[#283C25] cursor-pointer"
        >
          {STATUS_OPTIONS.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {t(opt.labelKey)}
            </option>
          ))}
        </select>

        <div className="flex items-center bg-[#F6F5F0] dark:bg-[#20291D] p-0.5 rounded-xl border border-[#EBE8DC] dark:border-[#2C3826]">
          <button
            type="button"
            onClick={() => onViewModeChange("grid")}
            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
              viewMode === "grid"
                ? "bg-white dark:bg-[#2B3825] text-[#283C25] dark:text-[#ECE9DD] shadow-xs"
                : "text-[#7A8272] hover:text-[#1E281C]"
            }`}
            title={t("adminCourses.gridView")}
            aria-label={t("adminCourses.gridView")}
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange("table")}
            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
              viewMode === "table"
                ? "bg-white dark:bg-[#2B3825] text-[#283C25] dark:text-[#ECE9DD] shadow-xs"
                : "text-[#7A8272] hover:text-[#1E281C]"
            }`}
            title={t("adminCourses.tableView")}
            aria-label={t("adminCourses.tableView")}
          >
            <List className="w-4 h-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={onNewProgram}
          className="px-3.5 py-2 bg-[#283C25] hover:bg-[#1E2E1B] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs transition-colors whitespace-nowrap"
        >
          <Plus className="w-3.5 h-3.5" />
          {t("adminPrograms.newProgram")}
        </button>
      </div>
    </div>
  );
}
