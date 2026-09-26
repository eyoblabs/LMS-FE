"use client";

import React from "react";
import { useI18n } from "@/i18n";

export function ProgressHeader() {
  const { t } = useI18n();

  return (
    <div className="space-y-1">
      <span className="text-[11px] font-semibold tracking-wider text-[#7A8272] dark:text-[#8D9685] uppercase">
        {t("studentProgress.eyebrow")}
      </span>
      <h1 className="text-2xl sm:text-3xl font-bold text-[#1E231B] dark:text-[#F3F5EE] tracking-tight">
        {t("studentProgress.title")}
      </h1>
      <p className="text-xs sm:text-sm text-[#666D5D] dark:text-[#9EA894]">
        {t("studentProgress.subtitle")}
      </p>
    </div>
  );
}
