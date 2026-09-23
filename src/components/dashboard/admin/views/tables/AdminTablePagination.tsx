"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface AdminTablePaginationProps {
  total: number;
}

export function AdminTablePagination({ total }: AdminTablePaginationProps) {
  return (
    <div className="p-4 border-t border-[#F0EFEA] flex items-center justify-between text-xs text-[#7A8272]">
      <span>Showing {total} records</span>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          className="p-1 rounded border border-[#E0DED4] hover:bg-black/5 disabled:opacity-40"
          disabled
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>
        <span className="w-6 h-6 rounded bg-[#253924] text-white flex items-center justify-center font-bold text-[11px]">
          1
        </span>
        <button
          type="button"
          className="p-1 rounded border border-[#E0DED4] hover:bg-black/5"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
