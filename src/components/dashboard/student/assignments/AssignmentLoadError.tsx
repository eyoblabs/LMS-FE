"use client";

import React from "react";
import { useI18n } from "@/i18n";

interface AssignmentLoadErrorProps {
  onRetry: () => void;
}

export function AssignmentLoadError({ onRetry }: AssignmentLoadErrorProps) {
  const { t } = useI18n();
  return (
    <div className="p-8 text-center bg-white dark:bg-[#1A2117] border border-[#E8E6DC] dark:border-[#2D3528] rounded-xl space-y-2">
      <p className="text-sm font-semibold text-[#1E231B] dark:text-[#ECEFE6]">
        {t("studentAssignments.loadError")}
      </p>
      <p className="text-xs text-[#7A8272] dark:text-[#8D9685]">{t("studentAssignments.loadErrorHint")}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-2 px-4 py-2 text-xs font-semibold rounded-lg bg-[#263622] text-white hover:bg-[#1E2B1B] cursor-pointer"
      >
        {t("studentAssignments.retry")}
      </button>
    </div>
  );
}
