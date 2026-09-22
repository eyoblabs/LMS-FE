"use client";

import React from "react";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { useI18n } from "@/i18n";

interface SidebarFooterProfileProps {
  teacherName?: string;
  initials?: string;
  avatarUrl?: string;
  effectiveCollapsed: boolean;
  onToggleCollapse?: () => void;
}

export function SidebarFooterProfile({
  effectiveCollapsed,
  onToggleCollapse,
}: SidebarFooterProfileProps) {
  const { t } = useI18n();

  if (!onToggleCollapse) return null;

  return (
    <div className="side-bottom p-2 border-t border-[#F2F1EA] dark:border-[#2A2F22] mt-auto transition-all">
      {effectiveCollapsed ? (
        <button
          type="button"
          onClick={onToggleCollapse}
          className="w-full flex items-center justify-center p-2 rounded-xl text-[#77796E] dark:text-[#A8AB9D] hover:text-[#292907] dark:hover:text-[#ECE9DD] hover:bg-[#FAF9F3] dark:hover:bg-[#242B1F] transition-colors cursor-pointer"
          title={t("common.expandSidebar")}
          aria-label={t("common.expandSidebar")}
        >
          <PanelLeftOpen className="w-4 h-4" />
        </button>
      ) : (
        <button
          type="button"
          onClick={onToggleCollapse}
          className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-[#77796E] dark:text-[#A8AB9D] hover:text-[#292907] dark:hover:text-[#ECE9DD] hover:bg-[#FAF9F3] dark:hover:bg-[#242B1F] transition-colors cursor-pointer group"
          title={t("common.collapseSidebar")}
          aria-label={t("common.collapseSidebar")}
        >
          <span className="truncate text-xs font-semibold text-[#77796E] dark:text-[#A8AB9D] group-hover:text-[#292907] dark:group-hover:text-[#ECE9DD]">
            {t("common.collapseSidebar")}
          </span>
          <PanelLeftClose className="w-4 h-4 text-[#77796E] dark:text-[#A8AB9D] group-hover:text-[#292907] dark:group-hover:text-[#ECE9DD] transition-colors shrink-0" />
        </button>
      )}
    </div>
  );
}

