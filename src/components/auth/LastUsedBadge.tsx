"use client";

import { useI18n } from "@/i18n";
import { cn } from "@/lib/utils";

interface LastUsedBadgeProps {
  className?: string;
}

export function LastUsedBadge({ className }: LastUsedBadgeProps) {
  const { t } = useI18n();

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-full px-2.5 py-0.5 font-manrope text-[11px] font-semibold leading-normal select-none pointer-events-none transition-all",
        "bg-[#faf8f2] text-[#8a6316] border border-[#d9a441] shadow-xs",
        "dark:bg-[#222a1c] dark:text-[#f3c267] dark:border-[#d9a441]/70",
        className
      )}
      aria-label={t("auth.common.lastUsed")}
    >
      {t("auth.common.lastUsed")}
    </span>
  );
}
