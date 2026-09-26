"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/i18n";
import { AssessmentCard } from "@/types/student";
import { AssessmentStatBar } from "./AssessmentStatBar";

interface AssessmentCardItemProps {
  card: AssessmentCard;
}

export function AssessmentCardItem({ card }: AssessmentCardItemProps) {
  const { t } = useI18n();

  return (
    <div className="bg-white dark:bg-[#1A2117] border border-[#E8E6DC] dark:border-[#2D3528] rounded-xl p-5 sm:p-7 space-y-5 shadow-xs">
      {/* Module Badge */}
      {/* TODO(i18n): card.moduleLabel is store-baked English ("MODULE 3 ASSESSMENT") — no dictionary key. */}
      <span className="inline-flex px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-[#F0F4EC] dark:bg-[#232B1E] text-[#4A6340] dark:text-[#A4C294]">
        {card.moduleLabel}
      </span>

      {/* Title & Subtitle */}
      <div>
        <h2 className="text-lg sm:text-xl font-bold text-[#1E231B] dark:text-[#F3F5EE] tracking-tight">
          {card.title}
        </h2>
        {/* TODO(i18n): card.subtitle is store-baked English ("Confirm your understanding before moving to the next lesson.") — no dictionary key. */}
        <p className="text-xs sm:text-sm text-[#666D5D] dark:text-[#9EA894] mt-1">
          {card.subtitle}
        </p>
      </div>

      {/* Stats */}
      <AssessmentStatBar card={card} />

      {/* Auto-save Note */}
      <div className="p-3 rounded-lg bg-[#F4F3EB] dark:bg-[#1E251A] text-xs text-[#666D5D] dark:text-[#9EA894]">
        {t("studentAssessments.autoSaveNote")}
      </div>

      {/* Start Button */}
      <Link
        href={`/dashboard/assessments/${card.id}`}
        className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#263622] hover:bg-[#1E2B1B] text-white rounded-lg text-xs sm:text-sm font-semibold shadow-xs transition-colors"
      >
        {t("studentAssessments.startAssessment")}
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}
