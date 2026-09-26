"use client";

import React from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { useI18n } from "@/i18n";

interface QuizBottomBarProps {
  onSaveAndExit: () => void;
  onSubmit: () => void;
  isSubmitting?: boolean;
}

export function QuizBottomBar({
  onSaveAndExit,
  onSubmit,
  isSubmitting = false,
}: QuizBottomBarProps) {
  const { t } = useI18n();

  return (
    <div className="flex items-center justify-between pt-2">
      <button
        type="button"
        onClick={onSaveAndExit}
        disabled={isSubmitting}
        className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg border border-[#D5D2C7] dark:border-[#384333] bg-white dark:bg-[#1A2117] text-xs sm:text-sm font-medium text-[#292907] dark:text-[#E8EBE3] hover:bg-[#F4F3EB] dark:hover:bg-[#232B1E] transition-colors"
      >
        {t("studentAssessments.saveAndExit")}
      </button>

      <button
        type="button"
        onClick={onSubmit}
        disabled={isSubmitting}
        className="inline-flex items-center gap-2 px-5 sm:px-6 py-2 sm:py-2.5 bg-[#263622] hover:bg-[#1E2B1B] text-white rounded-lg text-xs sm:text-sm font-semibold shadow-xs transition-colors disabled:opacity-50"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            {/* TODO(i18n): Submitting... — no dictionary key for a submitting label. */}
          </>
        ) : (
          <>
            {t("studentAssessments.submitAnswer")}
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>
    </div>
  );
}
