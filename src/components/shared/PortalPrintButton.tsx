"use client";

import React from "react";
import { Printer } from "lucide-react";
import { useI18n } from "@/i18n";
import { cn } from "@/lib/utils";

interface PortalPrintButtonProps {
  label?: string;
  className?: string;
}

/**
 * Print trigger button automatically hidden during print output via `.no-print`.
 */
export function PortalPrintButton({ label, className }: PortalPrintButtonProps) {
  const { t } = useI18n();

  return (
    <button
      type="button"
      onClick={() => window.print()}
      className={cn(
        "no-print px-3.5 py-2 bg-white dark:bg-[#1E271B] border border-[#E0DED4] dark:border-[#2D3A27] text-[#292907] dark:text-[#ECE9DD] rounded-xl text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/5 transition-colors inline-flex items-center gap-1.5 cursor-pointer shadow-xs shrink-0",
        className
      )}
    >
      <Printer className="w-3.5 h-3.5 text-[#5A6B52] dark:text-[#A8AB9D]" />
      <span>{label || t("simplePrint.printBtn")}</span>
    </button>
  );
}
