"use client";

import React from "react";
import { Search, LayoutGrid, List, Plus } from "lucide-react";
import { useI18n } from "@/i18n";

type CategoryFilter = "All" | "Active" | "Inactive";

interface CategoryToolbarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  statusFilter: CategoryFilter;
  onStatusFilterChange: (f: CategoryFilter) => void;
  viewMode: "grid" | "table";
  onViewModeChange: (v: "grid" | "table") => void;
  onAddCategory: () => void;
}

export function CategoryToolbar({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  viewMode,
  onViewModeChange,
  onAddCategory,
}: CategoryToolbarProps) {
  const { t } = useI18n();

  const STATUS_TABS: { value: CategoryFilter; label: string }[] = [
    { value: "All", label: t("adminCommon.filterAll") },
    { value: "Active", label: t("adminStatus.active") },
    { value: "Inactive", label: t("adminStatus.inactive") },
  ];

  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 bg-white dark:bg-[#1A2217] rounded-2xl border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs font-manrope">
      <div className="relative flex-1 max-w-sm">
        <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#7A8272]" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={t("adminCategories.searchPlaceholder")}
          className="w-full pl-9 pr-3 py-1.5 bg-[#F6F5F0] dark:bg-[#222E1E] border border-[#E0DED4] dark:border-[#2F3D28] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-1 focus:ring-[#30402C]"
        />
      </div>

      <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap justify-between sm:justify-end">
        <div className="flex items-center gap-1 bg-[#F6F5F0] dark:bg-[#222E1E] p-1 rounded-xl">
          {STATUS_TABS.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              onClick={() => onStatusFilterChange(value)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                statusFilter === value
                  ? "bg-white dark:bg-[#1A2217] text-[#1E281C] dark:text-[#ECE9DD] shadow-xs"
                  : "text-[#7A8272] hover:text-[#1E281C] dark:hover:text-[#ECE9DD]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 bg-[#F6F5F0] dark:bg-[#222E1E] p-1 rounded-xl">
          <button
            type="button"
            onClick={() => onViewModeChange("grid")}
            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
              viewMode === "grid"
                ? "bg-white dark:bg-[#1A2217] text-[#1E281C] dark:text-[#ECE9DD] shadow-xs"
                : "text-[#7A8272] hover:text-[#1E281C]"
            }`}
            title={t("adminCategories.gridView")}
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
            title={t("adminCategories.tableView")}
          >
            <List className="w-3.5 h-3.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={onAddCategory}
          className="px-4 py-2 bg-[#30402C] hover:bg-[#3D5238] text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          {t("adminCategories.addCategory")}
        </button>
      </div>
    </div>
  );
}
