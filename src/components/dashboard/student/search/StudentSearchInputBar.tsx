"use client";

import React from "react";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface StudentSearchInputBarProps {
  query: string;
  placeholder: string;
  autoFocus?: boolean;
  inputRef?: React.RefObject<HTMLInputElement | null>;
  onQueryChange: (val: string) => void;
  onFocus: () => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onClear: () => void;
  className?: string;
}

export function StudentSearchInputBar({
  query,
  placeholder,
  autoFocus = false,
  inputRef,
  onQueryChange,
  onFocus,
  onKeyDown,
  onClear,
  className = "",
}: StudentSearchInputBarProps) {
  return (
    <div className={cn("relative w-full", className)}>
      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8C9283] dark:text-[#9EA596] pointer-events-none" />
      <input
        ref={inputRef}
        type="text"
        role="combobox"
        aria-expanded={Boolean(query.trim())}
        aria-controls="student-global-search-results"
        aria-autocomplete="list"
        autoFocus={autoFocus}
        value={query}
        onFocus={onFocus}
        onChange={(e) => onQueryChange(e.target.value)}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        className="w-full h-10 pl-10 pr-16 bg-white dark:bg-[#242B1F] border border-[#E8E6DC] dark:border-[#333A2E] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] placeholder:text-[#8C9283] dark:placeholder:text-[#7A8272] focus:outline-hidden focus:ring-2 focus:ring-[#7B9860] focus:border-transparent transition-all shadow-2xs"
      />
      <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
        {query ? (
          <button
            type="button"
            onClick={onClear}
            className="w-5 h-5 rounded-full bg-gray-100 dark:bg-[#2E3628] hover:bg-gray-200 dark:hover:bg-[#3D4736] flex items-center justify-center text-[#7A8272] dark:text-[#C5CCBD] transition-colors cursor-pointer"
            aria-label="Clear search"
          >
            <X className="w-3 h-3" />
          </button>
        ) : (
          <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-semibold text-[#8C9283] dark:text-[#888F80] bg-[#F2EFE9] dark:bg-[#2E3628] border border-[#E5E2D8] dark:border-[#3A4533]">
            ⌘K
          </kbd>
        )}
      </div>
    </div>
  );
}
