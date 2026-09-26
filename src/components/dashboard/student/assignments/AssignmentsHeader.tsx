"use client";

import React from "react";
import { useI18n } from "@/i18n";

export function AssignmentsHeader() {
  const { t } = useI18n();

  return (
    <div className="space-y-1 mb-6">
      <span className="text-[11px] font-semibold tracking-wider text-[#5A6E4F] dark:text-[#8AA87A] uppercase">
        {t("studentAssignments.eyebrow")}
      </span>
      <h1 className="text-2xl sm:text-3xl font-bold text-[#1E231B] dark:text-[#F3F5EE] tracking-tight">
        {t("studentAssignments.title")}
      </h1>
      <p className="text-sm text-[#666D5D] dark:text-[#9EA894]">
        {t("studentAssignments.subtitle")}
      </p>
    </div>
  );
}
