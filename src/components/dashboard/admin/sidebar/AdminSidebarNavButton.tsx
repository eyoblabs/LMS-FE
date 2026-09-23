"use client";

import React from "react";
import { Plus, Minus } from "lucide-react";
import { AdminSection, AdminNavSubItem } from "@/types/admin";
import { useAdminUIStore } from "@/stores/admin/useAdminUIStore";
import { cn } from "@/lib/utils";

interface AdminSidebarNavButtonProps {
  id: AdminSection;
  label: string;
  iconEl: React.ReactNode;
  subItems?: AdminNavSubItem[];
  badge?: number | string;
  effectiveCollapsed: boolean;
}

export function AdminSidebarNavButton({
  id,
  label,
  iconEl,
  subItems = [],
  badge,
  effectiveCollapsed,
}: AdminSidebarNavButtonProps) {
  const {
    currentSection,
    currentSubItem,
    expandedAccordions,
    toggleAccordion,
    setSection,
  } = useAdminUIStore();

  const isExpanded = expandedAccordions.includes(id);
  const isActive = currentSection === id;

  const handleClick = () => {
    if (subItems.length > 0) {
      if (!effectiveCollapsed) {
        toggleAccordion(id);
      }
      setSection(id, subItems[0].id);
    } else {
      setSection(id);
    }
  };

  return (
    <div className="relative group w-full">
      <button
        type="button"
        onClick={handleClick}
        className={cn(
          "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs transition-all cursor-pointer select-none",
          effectiveCollapsed ? "justify-center px-0 w-10 h-10 mx-auto" : "",
          isActive
            ? "bg-[#283C25] dark:bg-[#3A4A31] text-white font-bold shadow-xs"
            : "text-[#38452E] dark:text-[#C9CCBB] font-medium hover:bg-[#FAF9F3] dark:hover:bg-[#242B1F] hover:text-[#292907] dark:hover:text-[#ECE9DD]"
        )}
      >
        <span className={cn("shrink-0", isActive ? "text-white" : "text-[#5A6B52] dark:text-[#93A085]")}>
          {iconEl}
        </span>

        {!effectiveCollapsed && (
          <>
            <span className="truncate flex-1 text-left">{label}</span>
            {subItems.length > 0 ? (
              <span className="text-[#8E9F8C] group-hover:text-current text-[11px] p-0.5">
                {isExpanded ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              </span>
            ) : badge !== undefined ? (
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#D9A441] text-[#292907] ml-auto shrink-0">
                {badge}
              </span>
            ) : null}
          </>
        )}
      </button>

      {/* Floating Tooltip in Collapsed Mode */}
      {effectiveCollapsed && (
        <div className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3.5 z-50 hidden group-hover:flex items-center gap-2 px-3 py-1.5 bg-[#282907] dark:bg-[#1C2016] text-white text-xs font-semibold rounded-lg shadow-2xl border border-[#D9A441]/30 whitespace-nowrap">
          <span>{label}</span>
          <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-[#282907] dark:border-r-[#1C2016]" />
        </div>
      )}

      {/* Sub-Items List */}
      {!effectiveCollapsed && isExpanded && subItems.length > 0 && (
        <div className="pl-6 space-y-0.5 pt-1 pb-1 animate-in fade-in duration-150">
          {subItems.map((sub) => {
            const isSubActive = isActive && currentSubItem === sub.id;
            return (
              <button
                key={sub.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSection(id, sub.id);
                }}
                className={cn(
                  "w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-medium transition-all text-left cursor-pointer",
                  isSubActive
                    ? "bg-[#304831] text-white font-bold shadow-2xs"
                    : "text-[#5A6B52] dark:text-[#9EA895] hover:text-[#292907] dark:hover:text-white hover:bg-[#F2F1EA] dark:hover:bg-[#252E20]"
                )}
              >
                <span className="truncate">{sub.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
