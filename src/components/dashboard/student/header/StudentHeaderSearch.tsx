"use client";

import React from "react";
import { Search } from "lucide-react";
import { useStudentDashboardStore } from "@/stores/student/useStudentDashboardStore";

export function StudentHeaderSearch() {
  const { searchQuery, setSearchQuery } = useStudentDashboardStore();

  return (
    <div className="relative w-full max-w-md">
      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8C9283] pointer-events-none" />
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search courses, lessons, library..."
        className="w-full h-10 pl-10 pr-4 rounded-xl bg-[#FFFFFF] dark:bg-[#1E241B] border border-[#E5E3D8] dark:border-[#2F3628] text-xs text-[#1F241A] dark:text-[#E8ECE2] placeholder-[#8C9283] focus:outline-hidden focus:ring-1 focus:ring-[#30402C] focus:border-[#30402C] transition-all shadow-2xs"
      />
    </div>
  );
}
