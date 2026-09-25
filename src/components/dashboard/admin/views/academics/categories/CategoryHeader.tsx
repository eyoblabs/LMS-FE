"use client";

import React from "react";
import { RefreshCw, Download, Layers } from "lucide-react";

interface CategoryHeaderProps {
  categoryCount: number;
  isLoading: boolean;
  onRefresh: () => void;
  onExport: () => void;
}

export function CategoryHeader({
  categoryCount,
  isLoading,
  onRefresh,
  onExport,
}: CategoryHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-manrope">
      <div>
        <div className="flex items-center gap-2.5 mb-1">
          <div className="p-1.5 rounded-lg bg-[#EAE6DC] dark:bg-[#253320] text-[#30402C] dark:text-[#A9DEA5]">
            <Layers className="w-4 h-4" />
          </div>
          <h2 className="text-2xl font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD]">
            Categories
          </h2>
          <span className="px-2 py-0.5 rounded-full bg-[#EAE6DC] dark:bg-[#253320] text-[#292907] dark:text-[#ECE9DD] text-[11px] font-semibold">
            {categoryCount} total
          </span>
        </div>
        <p className="text-xs text-[#7A8272] dark:text-[#9DA694]">
          Manage and govern your platform&apos;s academic categories and course disciplines.
        </p>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onRefresh}
          disabled={isLoading}
          className="px-3 py-2 bg-white dark:bg-[#1A2217] border border-[#E0DED4] dark:border-[#2C3826] text-[#292907] dark:text-[#ECE9DD] rounded-xl text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/5 transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-[#7B8272] ${isLoading ? "animate-spin" : ""}`} />
          Refresh
        </button>

        <button
          type="button"
          onClick={onExport}
          className="px-3.5 py-2 bg-white dark:bg-[#1A2217] border border-[#E0DED4] dark:border-[#2C3826] text-[#292907] dark:text-[#ECE9DD] rounded-xl text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/5 transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
        >
          <Download className="w-3.5 h-3.5 text-[#7B8272]" />
          Export CSV
        </button>
      </div>
    </div>
  );
}
