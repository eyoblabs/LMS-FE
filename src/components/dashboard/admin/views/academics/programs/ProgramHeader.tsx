"use client";

import React from "react";
import { RefreshCw, Download } from "lucide-react";

interface ProgramHeaderProps {
  programCount: number;
  isLoading: boolean;
  onRefresh: () => void;
  onExport: () => void;
}

export function ProgramHeader({
  programCount,
  isLoading,
  onRefresh,
  onExport,
}: ProgramHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-manrope">
      <div>
        <div className="flex items-center gap-2">
          <h2 className="text-2xl font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD]">
            Academic Programs
          </h2>
          <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-[#E8E6DC] dark:bg-[#2A3624] text-[#292907] dark:text-[#ECE9DD]">
            {programCount} Offerings
          </span>
        </div>
        <p className="text-xs text-[#7A8272] dark:text-[#9DA694] mt-0.5">
          Curriculum tracks, multi-year traditional schools (Zema, Qene, Metsihaf), and diploma offerings.
        </p>
      </div>

      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={onRefresh}
          className="p-2 bg-white dark:bg-[#1E271B] border border-[#E0DED4] dark:border-[#2D3A27] text-[#292907] dark:text-[#ECE9DD] rounded-xl text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer shadow-xs"
          title="Refresh"
        >
          <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
        </button>
        <button
          type="button"
          onClick={onExport}
          className="px-3.5 py-2 bg-white dark:bg-[#1E271B] border border-[#E0DED4] dark:border-[#2D3A27] text-[#292907] dark:text-[#ECE9DD] rounded-xl text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/5 transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
        >
          <Download className="w-3.5 h-3.5 text-[#7B8272]" />
          Export Programs
        </button>
      </div>
    </div>
  );
}
