"use client";

import React from "react";
import { Search, Bell, Menu } from "lucide-react";
import { useAdminUIStore } from "@/stores/admin/useAdminUIStore";
import { useAuthStore } from "@/stores/authStore";

export function AdminHeader() {
  const { searchQuery, setSearchQuery, toggleSidebar } = useAdminUIStore();
  const user = useAuthStore((state) => state.user);
  const fullName = user?.name?.trim() || "Dawit Tesfaye";
  const initials = fullName
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase() || "DT";

  return (
    <header className="h-16 px-6 bg-[#F8F7F0] flex items-center justify-between gap-4 border-b border-[#E8E6DC] shrink-0">
      <div className="flex items-center gap-3 flex-1 max-w-md">
        <button
          type="button"
          onClick={toggleSidebar}
          className="md:hidden p-2 rounded-lg text-[#292907] hover:bg-black/5"
          aria-label="Toggle sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="relative w-full">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#7B8272]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search people, courses, reports..."
            className="w-full pl-9 pr-4 py-2 bg-white rounded-full text-xs font-manrope text-[#292907] placeholder-[#8A8F82] border border-[#E0DED4] focus:outline-none focus:ring-1 focus:ring-[#2C412A] transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          className="px-2.5 py-1 bg-white border border-[#E0DED4] rounded-full text-xs font-semibold text-[#292907] hover:bg-black/5 transition-colors"
        >
          EN
        </button>

        <button
          type="button"
          className="p-2 text-[#464C3E] hover:text-[#292907] hover:bg-black/5 rounded-full transition-colors relative"
          aria-label="Notifications"
        >
          <Bell className="w-4 h-4" />
          <span className="w-1.5 h-1.5 bg-[#D9A441] rounded-full absolute top-2 right-2" />
        </button>

        <div className="w-8 h-8 rounded-full bg-[#1C2C1C] text-white flex items-center justify-center font-bold text-xs select-none shadow-sm">
          {initials}
        </div>
      </div>
    </header>
  );
}
