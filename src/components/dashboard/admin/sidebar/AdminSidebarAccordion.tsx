"use client";

import React from "react";
import { Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import { AdminSection, AdminNavSubItem } from "@/types/admin";
import { useAdminUIStore } from "@/stores/admin/useAdminUIStore";

interface AdminSidebarAccordionProps {
  id: AdminSection;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  subItems?: AdminNavSubItem[];
  isCollapsed?: boolean;
}

export function AdminSidebarAccordion({
  id,
  label,
  icon: Icon,
  subItems = [],
  isCollapsed = false,
}: AdminSidebarAccordionProps) {
  const {
    currentSection,
    currentSubItem,
    expandedAccordions,
    toggleAccordion,
    setSection,
  } = useAdminUIStore();

  const isExpanded = expandedAccordions.includes(id);
  const isSectionActive = currentSection === id;

  const handleGroupClick = () => {
    if (isCollapsed) return;
    toggleAccordion(id);
    if (!subItems.length) {
      setSection(id);
    }
  };

  const handleSubItemClick = (subId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSection(id, subId);
  };

  return (
    <div className="space-y-0.5">
      <button
        type="button"
        onClick={handleGroupClick}
        className={cn(
          "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-all group select-none text-left cursor-pointer",
          isSectionActive
            ? "bg-[#283F29] text-[#E8ECE2] shadow-xs font-semibold"
            : "text-[#B8C4B5] hover:bg-[#203220] hover:text-[#FFFFFF]"
        )}
      >
        <Icon
          className={cn(
            "w-4 h-4 shrink-0 transition-colors",
            isSectionActive ? "text-[#D9A441]" : "text-[#8E9F8C] group-hover:text-white"
          )}
        />
        {!isCollapsed && (
          <>
            <span className="truncate flex-1 font-manrope">{label}</span>
            {subItems.length > 0 && (
              <span className="text-[#8E9F8C] group-hover:text-white text-[11px] p-0.5">
                {isExpanded ? <Minus className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
              </span>
            )}
          </>
        )}
      </button>

      {!isCollapsed && isExpanded && subItems.length > 0 && (
        <div className="pl-6 space-y-0.5 pt-0.5 animate-in fade-in duration-150">
          {subItems.map((sub) => {
            const isSubActive = isSectionActive && currentSubItem === sub.id;
            return (
              <button
                key={sub.id}
                type="button"
                onClick={(e) => handleSubItemClick(sub.id, e)}
                className={cn(
                  "w-full flex items-center justify-between px-3 py-1.5 rounded-md text-xs font-medium transition-all text-left cursor-pointer",
                  isSubActive
                    ? "bg-[#304831] text-white font-semibold shadow-xs"
                    : "text-[#9EAEA0] hover:text-white hover:bg-[#223321]"
                )}
              >
                <span className="truncate font-manrope">{sub.label}</span>
                {sub.badge !== undefined && (
                  <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-[#1C2C1C] text-[#D9A441] border border-[#D9A441]/30">
                    {sub.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
