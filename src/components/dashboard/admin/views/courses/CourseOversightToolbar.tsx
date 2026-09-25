"use client";

import React from "react";
import { Search, X, LayoutGrid, List, SlidersHorizontal } from "lucide-react";
import { CourseStatus, CourseType } from "@/types/admin/courses";

interface CourseOversightToolbarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  statusFilter: CourseStatus | "All";
  onStatusFilterChange: (s: CourseStatus | "All") => void;
  categoryFilter: string;
  onCategoryFilterChange: (cat: string) => void;
  courseTypeFilter: CourseType | "All";
  onCourseTypeFilterChange: (t: CourseType | "All") => void;
  sortBy: "newest" | "oldest" | "title" | "students" | "lessons";
  onSortByChange: (sort: "newest" | "oldest" | "title" | "students" | "lessons") => void;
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
  const statusOptions: Array<CourseStatus | "All"> = [
    "All",
    "Published",
    "In Review",
    "Approved",
    "Draft",
    "Archived",
  ];

  const categories = [
    { id: "All", label: "All Categories" },
    { id: "theology", label: "Theology (ነገረ መለኮት)" },
    { id: "language", label: "Language (ግዕዝ)" },
    { id: "liturgy", label: "Liturgy (ሥርዓተ ቤተክርስቲያን)" },
    { id: "history", label: "History (ታሪክ)" },
    { id: "other", label: "Other" },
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
            placeholder="Search by title, Geez/Amharic name, instructor..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-8 py-2 bg-[#F8F7F0] dark:bg-[#131911] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#1E281C] dark:text-[#ECE9DD] placeholder-[#7A8272] focus:outline-none focus:ring-1 focus:ring-[#8C6218] dark:focus:ring-[#F3CA7E] transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#7A8272] hover:text-[#1E281C] dark:hover:text-[#ECE9DD]"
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
              onChange={(e) =>
                onSortByChange(
                  e.target.value as "newest" | "oldest" | "title" | "students" | "lessons"
                )
              }
              aria-label="Sort courses by"
              className="bg-transparent border-none text-xs text-[#1E281C] dark:text-[#ECE9DD] focus:outline-none cursor-pointer"
            >
              <option value="newest" className="bg-white dark:bg-[#1A2217]">Newest First</option>
              <option value="oldest" className="bg-white dark:bg-[#1A2217]">Oldest First</option>
              <option value="title" className="bg-white dark:bg-[#1A2217]">Title (A-Z)</option>
              <option value="students" className="bg-white dark:bg-[#1A2217]">Most Students</option>
              <option value="lessons" className="bg-white dark:bg-[#1A2217]">Most Lessons</option>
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
              title="Table View"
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
              title="Grid View"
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
                {status === "All" ? "All Statuses" : status}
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
            aria-label="Filter by category"
            className="px-2.5 py-1.5 bg-[#F8F7F0] dark:bg-[#131911] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#1E281C] dark:text-[#ECE9DD] focus:outline-none cursor-pointer"
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id} className="bg-white dark:bg-[#1A2217]">
                {c.label}
              </option>
            ))}
          </select>

          {/* Type Select */}
          <select
            value={courseTypeFilter}
            onChange={(e) => onCourseTypeFilterChange(e.target.value as CourseType | "All")}
            aria-label="Filter by course type"
            className="px-2.5 py-1.5 bg-[#F8F7F0] dark:bg-[#131911] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#1E281C] dark:text-[#ECE9DD] focus:outline-none cursor-pointer"
          >
            <option value="All" className="bg-white dark:bg-[#1A2217]">All Durations</option>
            <option value="long_term" className="bg-white dark:bg-[#1A2217]">Long Term (ረጅም ጊዜ)</option>
            <option value="short_term" className="bg-white dark:bg-[#1A2217]">Short Term (አጭር ጊዜ)</option>
          </select>
        </div>
      </div>
    </div>
  );
}
