"use client";

import React from "react";
import { Search, Filter, LayoutList, LayoutGrid } from "lucide-react";
import { useAdminAdmissionsStore } from "@/stores/admin/useAdminAdmissionsStore";
import { ApplicationStatus } from "@/types/admin/admissions";

export function AdmissionsToolbar() {
  const { search, statusFilter, programFilter, viewMode, setSearch, setStatusFilter, setProgramFilter, setViewMode } =
    useAdminAdmissionsStore();

  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 p-3 bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] shadow-sm mb-4">
      <div className="relative flex-1">
        <Search className="w-4 h-4 text-[#7E8272] dark:text-[#A6A89B] absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search applicants by name, email, or program..."
          className="w-full pl-9 pr-3.5 py-1.5 rounded-lg bg-[#F8F7F0] dark:bg-[#121610] border border-[#E8E6DC] dark:border-[#2A2F22] text-xs text-[#292907] dark:text-[#ECE9DD] placeholder:text-[#A6A89B] focus:outline-none focus:ring-1 focus:ring-[#D9A441]"
        />
      </div>

      <div className="flex items-center gap-2.5 flex-wrap">
        <div className="flex items-center gap-1.5">
          <Filter className="w-3.5 h-3.5 text-[#7E8272]" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as ApplicationStatus | "ALL")}
            className="px-2.5 py-1.5 rounded-lg bg-[#F8F7F0] dark:bg-[#121610] border border-[#E8E6DC] dark:border-[#2A2F22] text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-none"
          >
            <option value="ALL">All Statuses</option>
            <option value="PENDING">Pending Review</option>
            <option value="UNDER_REVIEW">Under Review</option>
            <option value="APPROVED">Approved</option>
            <option value="REJECTED">Rejected</option>
          </select>
        </div>

        <select
          value={programFilter}
          onChange={(e) => setProgramFilter(e.target.value)}
          className="px-2.5 py-1.5 rounded-lg bg-[#F8F7F0] dark:bg-[#121610] border border-[#E8E6DC] dark:border-[#2A2F22] text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-none"
        >
          <option value="ALL">All Programs</option>
          <option value="prog-zema">Zema Bet (ድጓና ጾመ ድጓ)</option>
          <option value="prog-qene">Qene Bet (ቅኔና ግእዝ)</option>
          <option value="prog-metsihaf">Metsihaf Bet (መጽሐፍ ቤት)</option>
          <option value="prog-liturgy">Liturgical Law (ቀኖና)</option>
        </select>

        <div className="flex items-center rounded-lg border border-[#E8E6DC] dark:border-[#2A2F22] p-0.5 bg-[#F8F7F0] dark:bg-[#121610]">
          <button
            onClick={() => setViewMode("table")}
            className={`p-1.5 rounded ${viewMode === "table" ? "bg-white dark:bg-[#1E2419] shadow-xs text-[#D9A441]" : "text-[#7E8272]"}`}
            title="Table View"
          >
            <LayoutList className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setViewMode("grid")}
            className={`p-1.5 rounded ${viewMode === "grid" ? "bg-white dark:bg-[#1E2419] shadow-xs text-[#D9A441]" : "text-[#7E8272]"}`}
            title="Grid View"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
