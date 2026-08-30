"use client";

import React from "react";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { useI18n } from "@/i18n";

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
  const { t } = useI18n();
  return (
    <div
      className={`side-bottom py-3 border-t border-[#F2F1EA] dark:border-[#2A2F22] ${
        effectiveCollapsed ? "px-2 flex-col gap-2 justify-center" : "px-3 justify-between"
      } flex items-center mt-auto transition-all`}
    >
      <div
        className={`teacher-mini flex items-center ${
          effectiveCollapsed ? "justify-center w-full" : "gap-2.5"
        }`}
      >
        <div
          className="avatar w-8 h-8 rounded-full bg-[#D9A441] text-[#292907] font-bold text-xs flex items-center justify-center shrink-0 shadow-xs cursor-pointer"
          title={teacherName}
          onClick={effectiveCollapsed ? onToggleCollapse : undefined}
        >
          {initials}
        </div>
        {!effectiveCollapsed && (
          <div className="overflow-hidden whitespace-nowrap">
            <b className="text-xs text-[#292907] dark:text-[#ECE9DD] block font-bold truncate max-w-[120px]">
              {teacherName}
            </b>
            <small className="text-[10px] text-[#77796E] dark:text-[#A8AB9D] block">{t("common.teacher")}</small>
          </div>
        )}
      </div>

      {/* Collapse/Expand button */}
      {onToggleCollapse && (
        <button
          type="button"
          onClick={onToggleCollapse}
          className={`p-1.5 rounded-lg text-[#77796E] dark:text-[#A8AB9D] hover:text-[#292907] dark:hover:text-[#ECE9DD] hover:bg-[#FAF9F3] dark:hover:bg-[#242B1F] transition-colors cursor-pointer ${
            effectiveCollapsed ? "mx-auto" : "ml-auto"
          }`}
          title={effectiveCollapsed ? t("common.expandSidebar") : t("common.collapseSidebar")}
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
