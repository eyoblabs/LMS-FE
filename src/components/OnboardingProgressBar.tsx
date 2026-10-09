"use client";

import React from "react";
import { useI18n } from "@/i18n";

export type OnboardingStep =
  | "welcome"
  | "language"
  | "profile"
  | "phone"
  | "email"
  | "referral"
  | "interests"
  | "goals"
  | "complete";

interface OnboardingProgressBarProps {
  step: OnboardingStep;
  allSteps: OnboardingStep[];
}

export function OnboardingProgressBar({ step, allSteps }: OnboardingProgressBarProps) {
  const { t } = useI18n();
  const currentIdx = allSteps.indexOf(step) + 1;
  const percentage = Math.round((currentIdx / allSteps.length) * 100);

  return (
    <div className="absolute top-6 sm:top-8 left-0 right-0 z-10">
      <div className="max-w-2xl mx-auto px-4">
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <span className="text-sm font-medium text-[#575757] dark:text-[#a0a59b]">
            {t("studentOnboarding.progress.stepOf", { current: currentIdx, total: allSteps.length })}
          </span>
          <span className="text-sm text-[#575757] dark:text-[#a0a59b]">{percentage}%</span>
        </div>
        <div className="h-2 bg-[#e9e9e9] dark:bg-[#2a3624] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#d9a441] transition-all duration-500 rounded-full"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </div>
  );
}
