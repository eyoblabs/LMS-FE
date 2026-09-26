"use client";

import React from "react";
import { Search, X } from "lucide-react";
import { useStudentDashboardStore } from "@/stores/student/useStudentDashboardStore";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n";

interface StudentSearchBarProps {
  className?: string;
  autoFocus?: boolean;
  onClearCallback?: () => void;
}

export function StudentSearchBar({
  className = "",
  autoFocus = false,
  onClearCallback,
}: StudentSearchBarProps) {
  const { searchQuery, setSearchQuery } = useStudentDashboardStore();
  const { t } = useI18n();

  const handleClear = () => {
    setSearchQuery("");
    onClearCallback?.();
  };

  return (
    <div className={cn("relative w-[360px] max-w-full", className)}>
      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
      <input
        type="text"
        autoFocus={autoFocus}
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder={t("studentHeader.searchPlaceholder")}
        role="searchbox"
        aria-label={t("studentHeader.searchLabel")}
        className="w-full h-10 pl-10 pr-9 bg-white dark:bg-[#242B1F] border border-[#E8E6DC] dark:border-[#333A2E] rounded-[10px] text-xs text-[#292907] dark:text-[#ECE9DD] placeholder:text-gray-400 focus:outline-hidden focus:ring-2 focus:ring-[#7B9860] transition-all shadow-2xs"
      />
      {searchQuery && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-gray-100 dark:bg-[#2E3628] hover:bg-gray-200 dark:hover:bg-[#3D4736] flex items-center justify-center text-gray-500 dark:text-[#C5CCBD] transition-colors cursor-pointer"
          aria-label={t("studentHeader.clearSearch")}
        >
          <X className="w-3 h-3" />
        </button>
      )}
    </div>
  );
}
