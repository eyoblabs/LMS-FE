"use client";

import React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { AdminSection, AdminNavSubItem } from "@/types/admin";
import { useAdminUIStore } from "@/stores/admin/useAdminUIStore";
import { useI18n } from "@/i18n";

interface AdminSidebarAccordionProps {
  id: AdminSection;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  subItems?: AdminNavSubItem[];
  isCollapsed?: boolean;
  badge?: number | string;
}

export function AdminSidebarAccordion({
  id,
  label,
  icon: Icon,
  subItems = [],
  isCollapsed = false,
  badge,
}: AdminSidebarAccordionProps) {
  const { t } = useI18n();
  const {
    currentSection,
    currentSubItem,
    expandedAccordions,
    toggleAccordion,
    setSection,
  } = useAdminUIStore();

  const isExpanded = !isCollapsed && expandedAccordions.includes(id);
  const isSectionActive = currentSection === id;

  const handleHeaderClick = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleAccordion(id);
  };

  /** Navigate without a full Next.js route transition — just update Zustand +
   *  push the URL so it stays bookmarkable. */
  const handleSubClick = (subId: string) => {
    setSection(id, subId);
    const href = `/dashboard/admin/${id}/${subId}`;
    window.history.pushState(null, "", href);
  };

  return (
    <div className="relative group w-full">
      {/* Accordion Trigger Button */}
      <button
        type="button"
        onClick={handleHeaderClick}
        title={isCollapsed ? label : undefined}
        className={cn(
          "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs transition-all cursor-pointer select-none",
          isCollapsed ? "justify-center px-0 w-10 h-10 mx-auto" : "",
          isSectionActive
            ? isCollapsed
              ? "bg-[#283C25] dark:bg-[#3A4A31] text-white font-bold shadow-xs"
              : "bg-[#EAECE3] dark:bg-[#232D1F] text-[#1E281C] dark:text-[#ECE9DD] font-semibold"
            : "text-[#414E3A] dark:text-[#C9CCBB] font-medium hover:bg-[#FAF9F3] dark:hover:bg-[#242B1F] hover:text-[#1E281C] dark:hover:text-[#ECE9DD]"
        )}
      >
        <span className={cn("shrink-0 relative", isSectionActive ? (isCollapsed ? "text-white" : "text-[#283C25] dark:text-[#96A886]") : "text-[#5A6B52] dark:text-[#93A085]")}>
          <Icon className="w-4 h-4" />
          {isCollapsed && badge !== undefined && Number(badge) > 0 && (
            <span className="absolute -top-1.5 -right-1.5 min-w-3.5 h-3.5 px-0.5 leading-3.5 text-center text-[9px] font-bold rounded-full bg-[#C84B31] text-white shadow-md">
              {Number(badge) > 99 ? "99+" : badge}
            </span>
          )}
        </span>

        {!isCollapsed && (
          <>
            <span className="truncate flex-1 text-left font-manrope text-xs font-semibold">{label}</span>
            {badge !== undefined && Number(badge) > 0 && (
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#C84B31] text-white shrink-0 shadow-2xs mr-1">
                {Number(badge) > 99 ? "99+" : badge}
              </span>
            )}
            <span className="p-0.5 rounded-md hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
              <ChevronDown
                className={cn(
                  "w-3.5 h-3.5 shrink-0 transition-transform duration-200",
                  isSectionActive ? "text-[#4A5741] dark:text-[#A8AB9D]" : "text-[#77796E] dark:text-[#A8AB9D] group-hover:text-[#292907] dark:group-hover:text-[#ECE9DD]",
                  isExpanded && "rotate-180"
                )}
              />
            </span>
          </>
        )}
      </button>

      {/* Floating Tooltip in Collapsed Mode */}
      {isCollapsed && (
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

      {/* Sub-Items List with branching tree guide lines */}
      {isExpanded && subItems.length > 0 && (
        <div className="relative pt-1 pb-1.5 space-y-1 animate-in fade-in duration-150">
          {/* Stem connecting parent header icon to first branch */}
          <span aria-hidden="true" className="absolute left-5 top-0 h-2 w-px bg-[#D5D3C5] dark:bg-[#34402E] pointer-events-none" />
          {subItems.map((sub, idx) => {
            const isSubActive = isSectionActive && currentSubItem === sub.id;
            const isLast = idx === subItems.length - 1;
            return (
              <div key={sub.id} className="relative flex items-center">
                {/* L-shaped curved branch line into the sub-item */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute left-5 -top-1.5 w-2.5 h-[calc(50%+6px)] border-l border-b rounded-bl-md pointer-events-none transition-colors",
                    isSubActive
                      ? "border-[#40572D] dark:border-[#96A886]"
                      : "border-[#D5D3C5] dark:border-[#34402E]"
                  )}
                />
                {/* Continuing vertical stem for subsequent items */}
                {!isLast && (
                  <span aria-hidden="true" className="absolute left-5 top-1/2 -bottom-1.5 w-px bg-[#D5D3C5] dark:bg-[#34402E] pointer-events-none" />
                )}
                <button
                  type="button"
                  onClick={() => handleSubClick(sub.id)}
                  className={cn(
                    "w-full ml-[30px] flex items-center justify-between px-2.5 py-2 rounded-lg text-xs transition-colors text-left cursor-pointer",
                    isSubActive
                      ? "bg-[#283C25] dark:bg-[#3A4A31] text-white font-bold shadow-xs"
                      : "text-[#54604C] dark:text-[#9EA895] hover:text-[#1E281C] dark:hover:text-[#ECE9DD] hover:bg-[#FAF9F3] dark:hover:bg-[#242B1F] font-medium"
                  )}
                >
                  <span className="truncate font-manrope">{t(sub.labelKey)}</span>
                  {sub.badge !== undefined && (
                    <span className={cn("text-[10px] px-1.5 py-0.2 rounded-full", isSubActive ? "bg-[#D9A441] text-[#292907] font-bold" : "bg-[#1C2C1C] text-[#D9A441] border border-[#D9A441]/30")}>
                      {sub.badge}
                    </span>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}