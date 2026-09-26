"use client";

import React from "react";
import { useI18n } from "@/i18n";

export function LiveClassesHeader() {
  const { t } = useI18n();

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between gap-4">
        <span className="text-[11px] font-semibold tracking-wider text-[#7A8272] dark:text-[#8D9685] uppercase">
          {t("studentLiveClasses.eyebrow")}
        </span>

        {/* Sync Status Badge */}
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] sm:text-xs font-medium bg-[#E8F2E4] text-[#2F6126] dark:bg-[#1E2E1A] dark:text-[#88C67C] border border-[#D0E5C9] dark:border-[#2C4426]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#2F6126] dark:bg-[#88C67C]" />
          {t("studentLiveClasses.syncComplete")}
        </span>
      </div>

      <h1 className="text-2xl sm:text-3xl font-bold text-[#1E231B] dark:text-[#F3F5EE] tracking-tight">
        {t("studentLiveClasses.title")}
      </h1>
      <p className="text-xs sm:text-sm text-[#666D5D] dark:text-[#9EA894]">
        {t("studentLiveClasses.subtitle")}
      </p>
    </div>
  );
}
