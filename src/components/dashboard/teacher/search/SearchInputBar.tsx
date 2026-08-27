"use client";

import React from "react";
import { Search, X } from "lucide-react";
import { useI18n } from "@/i18n";

interface SearchInputBarProps {
  query: string;
  placeholder: string;
  autoFocus: boolean;
  showDropdown: boolean;
  safeActiveIndex: number;
  onQueryChange: (val: string) => void;
  onFocus: () => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onClear: () => void;
}

export function SearchInputBar({
  query,
  placeholder,
  autoFocus,
  showDropdown,
  safeActiveIndex,
  onQueryChange,
  onFocus,
  onKeyDown,
  onClear,
}: SearchInputBarProps) {
  const { t } = useI18n();
  return (
    <div className="relative">
      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
      <input
        type="text"
        autoFocus={autoFocus}
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        onFocus={onFocus}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        role="combobox"
        aria-expanded={showDropdown}
        aria-controls="teacher-global-search-results"
        aria-activedescendant={showDropdown ? `teacher-search-result-${safeActiveIndex}` : undefined}
        aria-autocomplete="list"
        className="w-full h-10 pl-10 pr-9 bg-white border border-[#E8E6DC] rounded-[10px] text-xs text-[#292907] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#7B9860]"
      />
      {query && (
        <button
          type="button"
          onClick={onClear}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 transition-colors cursor-pointer"
          aria-label={t("search.clearSearch")}
        >
          <X className="w-3 h-3" />
        </button>
      )}
    </div>
  );
}
