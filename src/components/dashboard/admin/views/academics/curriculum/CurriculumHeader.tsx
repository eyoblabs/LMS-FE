"use client";

import React from "react";
import { Download, RefreshCw, Plus, Sparkles } from "lucide-react";

interface CurriculumHeaderProps {
  moduleCount: number;
  isLoading: boolean;
  onRefresh: () => void;
  onExport: () => void;
  onNewModule: () => void;
}

export function CurriculumHeader({
  moduleCount,
  isLoading,
  onRefresh,
  onExport,
  onNewModule,
}: CurriculumHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-manrope">
      <div>
        <div className="flex items-center gap-2">
          <h2 className="text-2xl font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD]">
            Curriculum Management
          </h2>
          <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-[#E8E6DC] dark:bg-[#2A3624] text-[#292907] dark:text-[#ECE9DD]">
            {moduleCount} Modules
          </span>
        </div>
        <p className="text-xs text-[#7A8272] dark:text-[#9DA694] mt-0.5">
          Syllabi, learning competencies, and semester module sequences for traditional and formal tracks.
        </p>
      </div>

      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={onRefresh}
          className="p-2 bg-white dark:bg-[#1E271B] border border-[#E0DED4] dark:border-[#2D3A27] text-[#292907] dark:text-[#ECE9DD] rounded-xl text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer shadow-xs"
          title="Refresh Curriculum"
        >
          <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
        </button>

        <button
          type="button"
          onClick={onExport}
          className="px-3.5 py-2 bg-white dark:bg-[#1E271B] border border-[#E0DED4] dark:border-[#2D3A27] text-[#292907] dark:text-[#ECE9DD] rounded-xl text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/5 transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
        >
          <Download className="w-3.5 h-3.5 text-[#7B8272]" />
          Export Matrix
        </button>

        <button
          type="button"
          onClick={onNewModule}
          className="px-3.5 py-2 bg-[#283C25] hover:bg-[#1E2E1B] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <Sparkles className="w-3 h-3 text-[#D9A441]" />
          New Module
        </button>
      </div>
    </div>
  );
}
