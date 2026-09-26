"use client";

import React from "react";
import { ArrowRight, Check } from "lucide-react";
import { useI18n } from "@/i18n";

interface AssignmentSubmitActionsProps {
  isSavedDraft: boolean;
  isSubmitting: boolean;
  onSaveDraft: () => void;
  onSubmit: () => void;
}

export function AssignmentSubmitActions({
  isSavedDraft,
  isSubmitting,
  onSaveDraft,
  onSubmit,
}: AssignmentSubmitActionsProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-4">
      {/* Alert Banner */}
      <div className="p-3.5 sm:p-4 rounded-lg bg-[#FDF6E2] dark:bg-[#2C2715] border border-[#F6E3AD] dark:border-[#4B401D] text-xs sm:text-sm text-[#875F11] dark:text-[#E8BD65]">
        {t("studentAssignments.immutableWarning")}
      </div>

      {/* Button Row */}
      <div className="flex items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={onSaveDraft}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white dark:bg-[#1E251A] hover:bg-[#F6F5ED] dark:hover:bg-[#283222] border border-[#DCD9CE] dark:border-[#353E2F] rounded-lg text-xs font-semibold text-[#30372A] dark:text-[#D5DEC9] transition-colors cursor-pointer"
        >
          {isSavedDraft ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#3E5235] dark:text-[#8EAE80]" />
              {t("studentAssignments.draftSaved")}
            </>
          ) : (
            t("studentAssignments.saveDraft")
          )}
        </button>

        <button
          type="button"
          disabled={isSubmitting}
          onClick={onSubmit}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#263622] hover:bg-[#1E2B1B] text-white rounded-lg text-xs sm:text-sm font-semibold shadow-xs transition-colors cursor-pointer disabled:opacity-50"
        >
          {isSubmitting ? t("studentAssignments.submitting") : t("studentAssignments.submitAssignment")}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
