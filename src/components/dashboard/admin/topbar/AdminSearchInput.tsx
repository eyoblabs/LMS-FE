"use client";

import React, { useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { useAdminUIStore } from "@/stores/admin/useAdminUIStore";

export function AdminSearchInput() {
  const { searchQuery, setSearchQuery } = useAdminUIStore();
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div
      className={`relative w-full max-w-[420px] transition-all ${
        isFocused ? "ring-2 ring-[#283F29]/20" : ""
      }`}
    >
      <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7B8272] pointer-events-none" />
      <input
        ref={inputRef}
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder="Search people, courses, reports..."
        className="w-full pl-9 pr-9 py-2 bg-white rounded-full text-xs font-manrope text-[#292907] placeholder-[#8A8F82] border border-[#E0DED4] focus:outline-none focus:border-[#2C412A] shadow-xs transition-colors"
      />
      {searchQuery && (
        <button
          type="button"
          onClick={() => {
            setSearchQuery("");
            inputRef.current?.focus();
          }}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8A8F82] hover:text-[#292907] p-0.5 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}
