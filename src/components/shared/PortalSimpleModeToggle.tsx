"use client";

import React from "react";
import { Sparkles, SlidersHorizontal } from "lucide-react";
import { useI18n } from "@/i18n";
import { cn } from "@/lib/utils";

interface PortalSimpleModeToggleProps {
  isSimpleMode: boolean;
  onToggle: () => void;
  collapsed?: boolean;
  hint?: string;
}

/**
 * Shared sidebar/settings toggle between Simple View (traditional-teacher friendly)
 * and Full IT View (all granular & technical controls).
 */
export function PortalSimpleModeToggle({
  isSimpleMode,
  onToggle,
  collapsed = false,
  hint,
}: PortalSimpleModeToggleProps) {
  const { t } = useI18n();

  if (collapsed) {
    return (
      <button
        type="button"
        onClick={onToggle}
        title={isSimpleMode ? t("simplePortal.switchToFull") : t("simplePortal.switchToSimple")}
        aria-label={isSimpleMode ? t("simplePortal.switchToFull") : t("simplePortal.switchToSimple")}
        className={cn(
          "w-full flex items-center justify-center p-2 rounded-xl transition-colors cursor-pointer",
          isSimpleMode
            ? "bg-[#EFF2E5] dark:bg-[#242F1E] text-[#30402C] dark:text-[#D9A441]"
            : "bg-[#F6EFDF] dark:bg-[#382E19] text-[#8A5F16] dark:text-[#E2B755]"
        )}
      >
        {isSimpleMode ? (
          <Sparkles className="w-4 h-4" />
        ) : (
          <SlidersHorizontal className="w-4 h-4" />
        )}
      </button>
    );
  }

  return (
    <div className="rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] bg-[#FAF9F3] dark:bg-[#1E261B] p-2.5 space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          {isSimpleMode ? (
            <Sparkles className="w-3.5 h-3.5 text-[#40572D] dark:text-[#D9A441] shrink-0" />
          ) : (
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#8A5F16] dark:text-[#E2B755] shrink-0" />
          )}
          <span className="text-[11px] font-bold text-[#292907] dark:text-[#ECE9DD] truncate">
            {isSimpleMode ? t("simplePortal.simpleView") : t("simplePortal.fullView")}
          </span>
        </div>

        <button
          type="button"
          onClick={onToggle}
          className="px-2 py-1 rounded-lg text-[10px] font-bold bg-white dark:bg-[#283222] border border-[#DFDDD2] dark:border-[#34402C] text-[#30402C] dark:text-[#ECE9DD] hover:bg-[#EFF2E5] dark:hover:bg-[#324029] transition-colors shrink-0 cursor-pointer"
        >
          {isSimpleMode ? t("simplePortal.fullView") : t("simplePortal.simpleView")}
        </button>
      </div>
      {hint && (
        <p className="text-[10px] leading-snug text-[#737669] dark:text-[#A8AB9D]">
          {hint}
        </p>
      )}
    </div>
  );
}
