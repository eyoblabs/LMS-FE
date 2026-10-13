"use client";

import React from "react";
import { CheckCircle2, Circle, BookMarked } from "lucide-react";
import { useGemgamiReviewStore } from "@/stores/gemgami/useGemgamiReviewStore";
import { DoctrinalCriteria } from "@/types/gemgami/review";
import { useI18n, TranslationKey } from "@/i18n";
import { cn } from "@/lib/utils";

interface CriterionItem {
  key: keyof DoctrinalCriteria;
  labelKey: TranslationKey;
}

const CRITERIA: CriterionItem[] = [
  { key: "christology", labelKey: "gemgamiReview.criterionChristology" },
  { key: "patristics", labelKey: "gemgamiReview.criterionPatristic" },
  { key: "liturgy", labelKey: "gemgamiReview.criterionLiturgical" },
  { key: "moral", labelKey: "gemgamiReview.criterionMoral" },
];

export function DoctrinalChecklist() {
  const { t } = useI18n();
  const { criteria, toggleCriterion, item } = useGemgamiReviewStore();
  const isApproved = item?.status === "approved";

  const completedCount = Object.values(criteria).filter(Boolean).length;
  const progressPercent = (completedCount / CRITERIA.length) * 100;

  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-2xs space-y-4">
      {/* Header */}
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#30402C] dark:text-[#D9A441]">
            <BookMarked className="w-4 h-4" />
            <h3 className="text-sm font-bold font-bricolage text-[#292907] dark:text-[#ECE9DD]">
              {t("gemgamiReview.doctrinalChecklistTitle")}
            </h3>
          </div>
          <span className="text-xs font-bold text-[#8C6D1F] dark:text-[#D9A441]">
            {completedCount} / {CRITERIA.length}
          </span>
        </div>
        <p className="text-[11px] text-[#77796E] dark:text-[#A8AB9D] leading-relaxed">
          {t("gemgamiReview.doctrinalChecklistDesc")}
        </p>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1.5 rounded-full bg-[#F0EFE9] dark:bg-[#252E20] overflow-hidden">
        <div
          className="h-full bg-[#30402C] dark:bg-[#D9A441] transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Checklist items */}
      <div className="space-y-2 pt-1">
        {CRITERIA.map((criterion) => {
          const isChecked = criteria[criterion.key];

          return (
            <button
              key={criterion.key}
              type="button"
              disabled={isApproved}
              onClick={() => toggleCriterion(criterion.key)}
              className={cn(
                "w-full text-left p-3 rounded-xl border transition-all flex items-start gap-3 cursor-pointer",
                isChecked
                  ? "bg-[#F7FAF5] dark:bg-[#1B261A] border-[#D1E4CB] dark:border-[#2D4229]"
                  : "bg-white dark:bg-[#1A2318] border-[#E8E6DC] dark:border-[#2A2F22] hover:bg-[#FAF9F3] dark:hover:bg-[#20271B]",
                isApproved && "cursor-default"
              )}
            >
              {isChecked ? (
                <CheckCircle2 className="w-4 h-4 text-[#30402C] dark:text-[#7CC472] shrink-0 mt-0.5" />
              ) : (
                <Circle className="w-4 h-4 text-[#A8AB9D] dark:text-[#5E6857] shrink-0 mt-0.5" />
              )}
              <span
                className={cn(
                  "text-xs leading-relaxed",
                  isChecked
                    ? "font-semibold text-[#292907] dark:text-[#ECE9DD]"
                    : "text-[#77796E] dark:text-[#A8AB9D]"
                )}
              >
                {t(criterion.labelKey)}
              </span>
            </button>
          );
        })}
      </div>

      <p className="text-[10px] text-[#8C6D1F] dark:text-[#D9A441] text-center pt-1">
        {t("gemgamiReview.allCriteriaRequired")}
      </p>
    </div>
  );
}
