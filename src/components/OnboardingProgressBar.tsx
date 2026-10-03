"use client";

import React from "react";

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
  const currentIdx = allSteps.indexOf(step) + 1;
  const percentage = Math.round((currentIdx / allSteps.length) * 100);

  return (
    <div className="absolute top-8 left-0 right-0 z-10">
      <div className="max-w-2xl mx-auto px-4">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-[#575757]">
            Step {currentIdx} of {allSteps.length}
          </span>
          <span className="text-sm text-[#575757]">{percentage}%</span>
        </div>
        <div className="h-2 bg-[#e9e9e9] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#d9a441] transition-all duration-500"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </div>
  );
}
