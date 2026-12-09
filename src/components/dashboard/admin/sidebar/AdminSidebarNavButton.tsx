"use client";

import React from "react";
import { AdminSection } from "@/types/admin";
import { useAdminUIStore } from "@/stores/admin/useAdminUIStore";
import { cn } from "@/lib/utils";

interface AdminSidebarNavButtonProps {
  id: AdminSection;
  label: string;
  iconEl: React.ReactNode;
  badge?: number | string;
  effectiveCollapsed: boolean;
  isActiveOverride?: boolean;
  defaultSubItem?: string;
}

export function AdminSidebarNavButton({
  id,
  label,
  iconEl,
  badge,
  effectiveCollapsed,
  isActiveOverride,
  defaultSubItem = "",
}: AdminSidebarNavButtonProps) {
  const { currentSection, setSection } = useAdminUIStore();
  const isActive = isActiveOverride ?? currentSection === id;

  /** Navigate without a full Next.js route transition — just update Zustand +
   *  push the URL so it stays bookmarkable. */
  const handleClick = () => {
    setSection(id, defaultSubItem);
    const href = id === "dashboard" ? "/dashboard/admin" : `/dashboard/admin/${id}`;
    window.history.pushState(null, "", href);
  };

  return (
    <div className="relative group w-full">
      <button
        type="button"
        onClick={handleClick}
        title={effectiveCollapsed ? label : undefined}
        className={cn(
          "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs transition-all cursor-pointer select-none",
          effectiveCollapsed ? "justify-center px-0 w-10 h-10 mx-auto" : "",
          isActive
            ? "bg-[#283C25] dark:bg-[#3A4A31] text-white font-bold shadow-xs"
            : "text-[#38452E] dark:text-[#C9CCBB] font-medium hover:bg-[#FAF9F3] dark:hover:bg-[#242B1F] hover:text-[#292907] dark:hover:text-[#ECE9DD]"
        )}
      >
        <span
          className={cn(
            "shrink-0 relative",
            isActive ? "text-white" : "text-[#5A6B52] dark:text-[#93A085]"
          )}
        >
          {iconEl}
          {effectiveCollapsed && badge !== undefined && Number(badge) > 0 && (
            <span className="absolute -top-1.5 -right-1.5 min-w-3.5 h-3.5 px-0.5 leading-3.5 text-center text-[9px] font-bold rounded-full bg-[#C84B31] text-white shadow-md">
              {Number(badge) > 99 ? "99+" : badge}
            </span>
          )}
        </span>

        {!effectiveCollapsed && (
          <>
            <span className="truncate flex-1 text-left font-manrope">{label}</span>
            {badge !== undefined && Number(badge) > 0 && (
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#C84B31] text-white ml-auto shrink-0 shadow-2xs">
                {Number(badge) > 99 ? "99+" : badge}
              </span>
            )}
          </>
        )}
      </button>

      {/* Floating Tooltip in Collapsed Mode */}
      {effectiveCollapsed && (
        <div className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3.5 z-50 hidden group-hover:flex items-center gap-2 px-3 py-1.5 bg-[#282907] dark:bg-[#1C2016] text-white text-xs font-semibold rounded-lg shadow-2xl border border-[#D9A441]/30 whitespace-nowrap">
          <span>{label}</span>
          {badge !== undefined && Number(badge) > 0 && (
            <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-[#C84B31] text-white">
              {Number(badge) > 99 ? "99+" : badge}
            </span>
          )}
          <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-[#282907] dark:border-r-[#1C2016]" />
        </div>
      )}
    </div>
  );
}
