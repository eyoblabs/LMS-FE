"use client";

import React from "react";
import { Search, X } from "lucide-react";

interface AdminSearchInputBarProps {
  query: string;
  placeholder: string;
  autoFocus?: boolean;
  showDropdown: boolean;
  safeActiveIndex: number;
  onQueryChange: (val: string) => void;
  onFocus: () => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onClear: () => void;
}

export function AdminSearchInputBar({
  query,
  placeholder,
  autoFocus = false,
  showDropdown,
  safeActiveIndex,
  onQueryChange,
  onFocus,
  onKeyDown,
  onClear,
}: AdminSearchInputBarProps) {
  return (
    <div className="relative w-full">
      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-[#7A8272] pointer-events-none" />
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
        aria-controls="admin-search-dropdown"
        aria-activedescendant={showDropdown ? `admin-search-item-${safeActiveIndex}` : undefined}
        aria-autocomplete="list"
        className="w-full h-10 pl-10 pr-9 bg-white dark:bg-[#242B1F] border border-[#E8E6DC] dark:border-[#333A2E] rounded-[10px] text-xs text-[#292907] dark:text-[#ECE9DD] placeholder:text-gray-400 dark:placeholder:text-[#7A8272] focus:outline-none focus:ring-2 focus:ring-[#7B9860] dark:focus:ring-[#D9A441] transition-colors"
      />
      {query && (
        <button
          type="button"
          onClick={onClear}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-gray-100 dark:bg-[#2F372A] hover:bg-gray-200 dark:hover:bg-[#3D4737] flex items-center justify-center text-gray-500 dark:text-[#A8AB9D] transition-colors cursor-pointer"
          aria-label="Clear search"
        >
          <X className="w-3 h-3" />
        </button>
      )}
    </div>
  );
}
