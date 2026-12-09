"use client";

import React from "react";
import { Globe } from "lucide-react";
import { useI18n } from "@/i18n";
import { cn } from "@/lib/utils";

interface PortalLanguageToggleProps {
  className?: string;
}

/**
 * One-click topbar toggle between Amharic (አማርኛ) and English so teachers
 * do not need to hunt through menus or settings to switch language.
 */
export function PortalLanguageToggle({ className }: PortalLanguageToggleProps) {
  const { language, setLanguage, t } = useI18n();
  const isAmharic = language === "am";

  return (
    <button
      type="button"
      data-tour="language-toggle"
      onClick={() => setLanguage(isAmharic ? "en" : "am")}
      title={t("simplePortal.switchLanguageTooltip")}
      aria-label={t("simplePortal.switchLanguageTooltip")}
      className={cn(
        "h-8 px-2.5 rounded-full bg-white dark:bg-[#242B1F] border border-[#E8E6DC] dark:border-[#333A2E] flex items-center gap-1.5 text-xs font-bold text-[#292907] dark:text-[#ECE9DD] hover:bg-[#FAF9F3] dark:hover:bg-[#2B3325] transition-colors cursor-pointer shrink-0",
        className
      )}
    >
      <Globe className="w-3.5 h-3.5 text-[#477337] dark:text-[#A3C982] shrink-0" />
      <span>{isAmharic ? t("simplePortal.switchToEnglish") : t("simplePortal.switchToAmharic")}</span>
    </button>
  );
}
