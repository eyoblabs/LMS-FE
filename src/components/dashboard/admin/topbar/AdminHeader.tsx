"use client";

import React, { useState } from "react";
import { Bell, Menu } from "lucide-react";
import { useAdminUIStore } from "@/stores/admin/useAdminUIStore";
import { AdminSearchInput } from "./AdminSearchInput";
import { AdminProfileMenu } from "./AdminProfileMenu";

export function AdminHeader() {
  const { currentSection, currentSubItem, toggleSidebar } = useAdminUIStore();
  const [lang, setLang] = useState<"EN" | "AM">("EN");

  const formatBreadcrumb = () => {
    const sec = currentSection.toUpperCase().replace("-", " ");
    if (!currentSubItem) return `SUPER ADMIN / ${sec}`;
    const sub = currentSubItem.toUpperCase().replace("-", " ");
    return `SUPER ADMIN / ${sec} / ${sub}`;
  };

  return (
    <header className="h-16 px-4 md:px-8 bg-[#F8F7F0] flex items-center justify-between gap-4 border-b border-[#E8E6DC] shrink-0 sticky top-0 z-20">
      {/* LEFT: MOBILE TOGGLE & BREADCRUMB */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={toggleSidebar}
          className="md:hidden p-2 rounded-lg text-[#292907] hover:bg-black/5 cursor-pointer"
          aria-label="Toggle sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="text-[11px] font-bold text-[#737669] tracking-wider truncate font-manrope">
          {formatBreadcrumb()}
        </div>
      </div>

      {/* CENTER: SEARCH INPUT */}
      <div className="hidden md:flex flex-1 justify-center max-w-md">
        <AdminSearchInput />
      </div>

      {/* RIGHT: CONTROLS & PROFILE */}
      <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
        <button
          type="button"
          onClick={() => setLang(lang === "EN" ? "AM" : "EN")}
          className="px-2.5 py-1 bg-white border border-[#E0DED4] rounded-full text-xs font-semibold text-[#292907] hover:bg-black/5 transition-colors cursor-pointer select-none"
        >
          {lang}
        </button>

        <button
          type="button"
          className="p-2 text-[#464C3E] hover:text-[#292907] hover:bg-black/5 rounded-full transition-colors relative cursor-pointer"
          aria-label="Notifications"
        >
          <Bell className="w-4 h-4" />
          <span className="w-1.5 h-1.5 bg-[#D9A441] rounded-full absolute top-2 right-2 ring-1 ring-white" />
        </button>

        <AdminProfileMenu />
      </div>
    </header>
  );
}
