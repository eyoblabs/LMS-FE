"use client";

import React from "react";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";

interface SidebarFooterProfileProps {
  teacherName: string;
  initials: string;
  effectiveCollapsed: boolean;
  onToggleCollapse?: () => void;
}

export function SidebarFooterProfile({
  teacherName,
  initials,
  effectiveCollapsed,
  onToggleCollapse,
}: SidebarFooterProfileProps) {
  return (
    <div className="side-bottom py-3 border-t border-[#F2F1EA] px-2.5 flex items-center justify-between mt-auto">
      <div
        className={`teacher-mini flex items-center ${
          effectiveCollapsed ? "justify-center" : "gap-2.5"
        }`}
      >
        <div
          className="avatar w-8 h-8 rounded-full bg-[#D9A441] text-[#292907] font-bold text-xs flex items-center justify-center shrink-0 shadow-xs"
          title={effectiveCollapsed ? teacherName : undefined}
        >
          {initials}
        </div>
        {!effectiveCollapsed && (
          <div className="overflow-hidden whitespace-nowrap">
            <b className="text-xs text-[#292907] block font-bold truncate max-w-[110px]">
              {teacherName}
            </b>
            <small className="text-[10px] text-[#77796E] block">Teacher</small>
          </div>
        )}
      </div>

      {/* Collapse/Expand button */}
      {onToggleCollapse && (
        <button
          type="button"
          onClick={onToggleCollapse}
          className={`p-1.5 rounded-lg text-[#77796E] hover:text-[#292907] hover:bg-[#FAF9F3] transition-colors cursor-pointer ${
            effectiveCollapsed ? "hidden" : "ml-auto"
          }`}
          title={effectiveCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {effectiveCollapsed ? (
            <PanelLeftOpen className="w-4 h-4" />
          ) : (
            <PanelLeftClose className="w-4 h-4" />
          )}
        </button>
      )}
    </div>
  );
}
