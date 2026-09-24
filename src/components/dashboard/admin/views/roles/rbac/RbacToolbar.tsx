"use client";

import React from "react";
import { Search } from "lucide-react";
import { PermissionModule } from "@/types/admin/permissions";
import { MODULE_ORDER } from "../rbacConstants";

interface RbacToolbarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedModule: PermissionModule | "All";
  onModuleChange: (mod: PermissionModule | "All") => void;
  totalFiltered: number;
}

export function RbacToolbar({
  searchQuery,
  onSearchChange,
  selectedModule,
  onModuleChange,
  totalFiltered,
}: RbacToolbarProps) {
  const tabs: (PermissionModule | "All")[] = ["All", ...MODULE_ORDER];

  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 p-3 rounded-2xl bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs">
      <div className="relative flex-1 max-w-sm">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#7A8272]" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Filter capabilities by name or code..."
          className="w-full pl-9 pr-4 py-2 bg-[#F6F5F0] dark:bg-[#20291D] border border-[#EBE8DC] dark:border-[#2C3826] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] placeholder:text-[#8D9684] focus:outline-none focus:ring-1 focus:ring-[#283C25]"
        />
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
        {tabs.map((mod) => (
          <button
            key={mod}
            type="button"
            onClick={() => onModuleChange(mod)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
              selectedModule === mod
                ? "bg-[#283C25] text-white shadow-xs"
                : "bg-[#F6F5F0] dark:bg-[#20291D] text-[#7A8272] dark:text-[#9DA694] hover:text-[#1E281C] dark:hover:text-[#ECE9DD]"
            }`}
          >
            {mod}
          </button>
        ))}
        <span className="text-[11px] font-bold text-[#7B8573] dark:text-[#9DA694] px-2 whitespace-nowrap">
          ({totalFiltered})
        </span>
      </div>
    </div>
  );
}
