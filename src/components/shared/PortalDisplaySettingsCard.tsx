"use client";

import React from "react";
import { Sparkles, SlidersHorizontal, Type } from "lucide-react";
import { useI18n } from "@/i18n";
import { cn } from "@/lib/utils";

interface PortalDisplaySettingsCardProps {
  isSimpleMode: boolean;
  onToggleSimpleMode: () => void;
  isLargeText: boolean;
  onToggleLargeText: () => void;
  description: string;
}

/**
 * Shared settings card allowing teachers and admins to switch between Simple View / Full IT View
 * and enable Large Text reading mode.
 */
export function PortalDisplaySettingsCard({
  isSimpleMode,
  onToggleSimpleMode,
  isLargeText,
  onToggleLargeText,
  description,
}: PortalDisplaySettingsCardProps) {
  const { t } = useI18n();

  return (
    <div className="rounded-2xl border border-[#E8E6DC] dark:border-[#2A2F22] bg-white dark:bg-[#1C2318] p-4 sm:p-5 space-y-4 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-[#EFF2E5] dark:bg-[#242F1E] text-[#30402C] dark:text-[#D9A441] shrink-0">
            {isSimpleMode ? <Sparkles className="w-4 h-4" /> : <SlidersHorizontal className="w-4 h-4" />}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-[#1B281B] dark:text-[#ECE9DD]">
                {t("simplePortal.settingsModeCardTitle")}
              </h2>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#EFF2E5] dark:bg-[#242F1E] text-[#30402C] dark:text-[#D9A441]">
                {isSimpleMode ? t("simplePortal.simpleView") : t("simplePortal.fullView")}
              </span>
            </div>
            <p className="text-xs text-[#6A7565] dark:text-[#A6A89B] mt-1">
              {description}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onToggleSimpleMode}
          className="px-4 py-2 rounded-xl text-xs font-bold bg-[#283C25] text-white hover:bg-[#354E31] transition-colors shrink-0 cursor-pointer"
        >
          {isSimpleMode ? t("simplePortal.openFullModeBtn") : t("simplePortal.switchToSimple")}
        </button>
      </div>

      <div className="pt-3 border-t border-[#E8E6DC] dark:border-[#2A2F22] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-[#FAF9F3] dark:bg-[#242F1E] text-[#5A6B52] dark:text-[#D9A441] shrink-0 border border-[#E8E6DC] dark:border-[#2A2F22]">
            <Type className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-[#1B281B] dark:text-[#ECE9DD]">
                {t("simplePortal.largeTextSettingsTitle")}
              </h3>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FAF9F3] dark:bg-[#242F1E] text-[#5A6B52] dark:text-[#A8AB9D] border border-[#E8E6DC] dark:border-[#2A2F22]">
                {isLargeText ? t("simplePortal.largeText") : t("simplePortal.normalText")}
              </span>
            </div>
            <p className="text-xs text-[#6A7565] dark:text-[#A6A89B] mt-0.5">
              {t("simplePortal.largeTextSettingsDesc")}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onToggleLargeText}
          aria-pressed={isLargeText}
          className={cn(
            "px-4 py-2 rounded-xl text-xs font-bold border transition-colors shrink-0 cursor-pointer",
            isLargeText
              ? "bg-[#283C25] text-white border-[#283C25] hover:bg-[#354E31]"
              : "bg-[#FAF9F3] dark:bg-[#242B1F] text-[#292907] dark:text-[#ECE9DD] border-[#DFDDD2] dark:border-[#34402C] hover:bg-[#EFF2E5]"
          )}
        >
          {isLargeText ? t("simplePortal.largeTextToggleOff") : t("simplePortal.largeTextToggleOn")}
        </button>
      </div>
    </div>
  );
}
