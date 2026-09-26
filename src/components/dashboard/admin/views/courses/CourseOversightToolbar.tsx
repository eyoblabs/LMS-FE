"use client";

import React from "react";
import { Search, X, LayoutGrid, List, SlidersHorizontal } from "lucide-react";
import { CourseStatus, CourseType } from "@/types/admin/courses";
import { useI18n, type TranslationKey } from "@/i18n";
import { COURSE_STATUS_FILTER_KEY } from "@/i18n/status";

type SortOption = "newest" | "oldest" | "title" | "students" | "lessons";

const CATEGORY_LABEL_KEY: Record<string, TranslationKey> = {
  All: "adminCourses.allCategories",
  theology: "adminCourses.categoryTheology",
  language: "adminCourses.categoryLanguage",
  liturgy: "adminCourses.categoryLiturgy",
  history: "adminCourses.categoryHistory",
  other: "adminCourses.categoryOther",
};

const CATEGORY_IDS = ["All", "theology", "language", "liturgy", "history", "other"];

const SORT_LABEL_KEY: Record<SortOption, TranslationKey> = {
  newest: "adminCourses.sortNewest",
  oldest: "adminCourses.sortOldest",
  title: "adminCourses.sortTitle",
  students: "adminCourses.sortMostStudents",
  lessons: "adminCourses.sortMostLessons",
};

const SORT_OPTIONS: SortOption[] = ["newest", "oldest", "title", "students", "lessons"];

const TYPE_LABEL_KEY: Record<CourseType | "All", TranslationKey> = {
  All: "adminCourses.allDurations",
  long_term: "adminCourses.typeLongTerm",
  short_term: "adminCourses.typeShortTerm",
};

const TYPE_OPTIONS: Array<CourseType | "All"> = ["All", "long_term", "short_term"];

interface CourseOversightToolbarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  statusFilter: CourseStatus | "All";
  onStatusFilterChange: (s: CourseStatus | "All") => void;
  categoryFilter: string;
  onCategoryFilterChange: (cat: string) => void;
  courseTypeFilter: CourseType | "All";
  onCourseTypeFilterChange: (t: CourseType | "All") => void;
  sortBy: SortOption;
  onSortByChange: (sort: SortOption) => void;
  viewMode: "table" | "grid";
  onViewModeChange: (m: "table" | "grid") => void;
}

export function CourseOversightToolbar({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  categoryFilter,
  onCategoryFilterChange,
  courseTypeFilter,
  onCourseTypeFilterChange,
  sortBy,
  onSortByChange,
  viewMode,
  onViewModeChange,
}: CourseOversightToolbarProps) {
  const { t } = useI18n();

  const statusOptions: Array<CourseStatus | "All"> = [
    "All",
    "Published",
    "In Review",
    "Approved",
    "Draft",
    "Archived",
  ];

  return (
    <div className="bg-white dark:bg-[#1A2217] p-3.5 rounded-2xl border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs space-y-3 font-manrope">
      {/* Top row: search + view mode toggle + sort */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#7A8272] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder={t("adminCourses.searchPlaceholder")}
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-8 py-2 bg-[#F8F7F0] dark:bg-[#131911] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#1E281C] dark:text-[#ECE9DD] placeholder-[#7A8272] focus:outline-none focus:ring-1 focus:ring-[#8C6218] dark:focus:ring-[#F3CA7E] transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#7A8272] hover:text-[#1E281C] dark:hover:text-[#ECE9DD]"
              title={t("adminCourses.clearSearch")}
              aria-label={t("adminCourses.clearSearch")}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* View Mode Toggle and Sorting */}
        <div className="flex items-center gap-2 self-end sm:self-auto">
          {/* Sort By Dropdown */}
          <div className="flex items-center gap-1.5 bg-[#F8F7F0] dark:bg-[#131911] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl px-2.5 py-1.5 text-xs">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#7A8272]" />
            <select
              value={sortBy}
              onChange={(e) => onSortByChange(e.target.value as SortOption)}
              aria-label={t("adminCourses.sortByLabel")}
              className="bg-transparent border-none text-xs text-[#1E281C] dark:text-[#ECE9DD] focus:outline-none cursor-pointer"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option} value={option} className="bg-white dark:bg-[#1A2217]">
                  {t(SORT_LABEL_KEY[option])}
                </option>
              ))}
            </select>
          </div>

          {/* Grid vs Table toggle */}
          <div className="flex items-center p-0.5 bg-[#F8F7F0] dark:bg-[#131911] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl">
            <button
              type="button"
              onClick={() => onViewModeChange("table")}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                viewMode === "table"
                  ? "bg-white dark:bg-[#1E271B] text-[#1E281C] dark:text-[#ECE9DD] shadow-2xs font-bold"
                  : "text-[#7A8272] hover:text-[#1E281C] dark:hover:text-[#ECE9DD]"
              }`}
              title={t("adminCourses.tableView")}
              aria-label={t("adminCourses.tableView")}
            >
              <List className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange("grid")}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                viewMode === "grid"
                  ? "bg-white dark:bg-[#1E271B] text-[#1E281C] dark:text-[#ECE9DD] shadow-2xs font-bold"
                  : "text-[#7A8272] hover:text-[#1E281C] dark:hover:text-[#ECE9DD]"
              }`}
              title={t("adminCourses.gridView")}
              aria-label={t("adminCourses.gridView")}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom row: status filter pills + category & type dropdowns */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5 pt-2 border-t border-[#EBE8DC]/80 dark:border-[#2C3826]/80">
        {/* Status Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          {statusOptions.map((status) => {
            const isSelected = statusFilter === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => onStatusFilterChange(status)}
                className={`px-3 py-1 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer select-none ${
                  isSelected
                    ? "bg-[#1E281C] text-white dark:bg-[#ECE9DD] dark:text-[#1E281C] shadow-2xs"
                    : "bg-[#F8F7F0] dark:bg-[#131911] text-[#7A8272] dark:text-[#9DA694] hover:bg-[#EBE8DC] dark:hover:bg-[#20291B]"
                }`}
              >
                {t(COURSE_STATUS_FILTER_KEY[status])}
              </button>
            );
          })}
        </div>

        {/* Category & Course Type Filters */}
        <div className="flex items-center gap-2 self-start md:self-auto">
          {/* Category Select */}
          <select
            value={categoryFilter}
            onChange={(e) => onCategoryFilterChange(e.target.value)}
            aria-label={t("adminCourses.filterByCategory")}
            className="px-2.5 py-1.5 bg-[#F8F7F0] dark:bg-[#131911] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#1E281C] dark:text-[#ECE9DD] focus:outline-none cursor-pointer"
          >
            {CATEGORY_IDS.map((id) => (
              <option key={id} value={id} className="bg-white dark:bg-[#1A2217]">
                {t(CATEGORY_LABEL_KEY[id])}
              </option>
            ))}
          </select>

          {/* Type Select */}
          <select
            value={courseTypeFilter}
            onChange={(e) => onCourseTypeFilterChange(e.target.value as CourseType | "All")}
            aria-label={t("adminCourses.filterByCourseType")}
            className="px-2.5 py-1.5 bg-[#F8F7F0] dark:bg-[#131911] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#1E281C] dark:text-[#ECE9DD] focus:outline-none cursor-pointer"
          >
            {TYPE_OPTIONS.map((option) => (
              <option key={option} value={option} className="bg-white dark:bg-[#1A2217]">
                {t(TYPE_LABEL_KEY[option])}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
