"use client";

import React from "react";
import { PanelLeftClose, PanelLeftOpen, Type } from "lucide-react";
import { useI18n } from "@/i18n";
import { useGemgamiUIStore } from "@/stores/gemgami/useGemgamiUIStore";
import { cn } from "@/lib/utils";

interface GemgamiSidebarFooterProps {
  effectiveCollapsed: boolean;
  onToggleCollapse?: () => void;
}

export function GemgamiSidebarFooter({
  effectiveCollapsed,
  onToggleCollapse,
}: GemgamiSidebarFooterProps) {
  const { t } = useI18n();
  const { isLargeText, toggleLargeText } = useGemgamiUIStore();

  return (
    <div className="side-bottom p-2 border-t border-[#F2F1EA] dark:border-[#2A2F22] mt-auto space-y-2 transition-all">
      {effectiveCollapsed ? (
        <button
          type="button"
          onClick={toggleLargeText}
          title={isLargeText ? t("simplePortal.largeTextToggleOff") : t("simplePortal.largeTextToggleOn")}
          aria-label={isLargeText ? t("simplePortal.largeTextToggleOff") : t("simplePortal.largeTextToggleOn")}
          className={cn(
            "w-full flex items-center justify-center p-2 rounded-xl transition-colors cursor-pointer",
            isLargeText
              ? "bg-[#30402C] text-white dark:bg-[#D9A441] dark:text-[#1E281C]"
              : "bg-[#FAF9F3] dark:bg-[#1E261B] text-[#5A6B52] dark:text-[#A8AB9D] hover:bg-[#EFF2E5]"
          )}
        >
          <Type className="w-4 h-4" />
        </button>
      ) : (
        <div className="rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] bg-[#FAF9F3] dark:bg-[#1E261B] px-2.5 py-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <Type className="w-3.5 h-3.5 text-[#5A6B52] dark:text-[#A8AB9D] shrink-0" />
            <span className="text-[11px] font-semibold text-[#292907] dark:text-[#ECE9DD] truncate">
              {t("simplePortal.largeText")}
            </span>
          </div>
          <button
            type="button"
            onClick={toggleLargeText}
            aria-pressed={isLargeText}
            className={cn(
              "px-2 py-1 rounded-lg text-[10px] font-bold border transition-colors shrink-0 cursor-pointer",
              isLargeText
                ? "bg-[#30402C] text-white border-[#30402C] dark:bg-[#D9A441] dark:text-[#1E281C] dark:border-[#D9A441]"
                : "bg-white dark:bg-[#283222] text-[#30402C] dark:text-[#ECE9DD] border-[#DFDDD2] dark:border-[#34402C] hover:bg-[#EFF2E5]"
            )}
          >
            {isLargeText ? t("simplePortal.normalText") : "A+"}
          </button>
        </div>
      )}

      {onToggleCollapse &&
        (effectiveCollapsed ? (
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
        ))}
    </div>
  );
}
