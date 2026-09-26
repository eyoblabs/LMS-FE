"use client";

import React from "react";
import { useI18n } from "@/i18n";

interface QuizProgressBarProps {
  currentPage: number;
  totalQuestions: number;
  timeRemainingSeconds: number;
}

export function QuizProgressBar({
  currentPage,
  totalQuestions,
  timeRemainingSeconds,
}: QuizProgressBarProps) {
  const { t } = useI18n();

  const progressPercent = (currentPage / Math.ceil(totalQuestions / 3)) * 100;
  const minutes = Math.floor(timeRemainingSeconds / 60);
  const seconds = timeRemainingSeconds % 60;
  const timeStr = `${minutes}:${seconds.toString().padStart(2, "0")}`;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs text-[#4E5647] dark:text-[#B4C0AB]">
          {t("studentAssessments.questionOf", {
            current: currentPage,
            total: totalQuestions,
          })}
        </span>
        <span className="text-xs font-medium text-[#4E5647] dark:text-[#B4C0AB]">
          {t("studentAssessments.timeRemaining", { time: timeStr })}
        </span>
      </div>
      <div className="h-1.5 w-full bg-[#E8E6DC] dark:bg-[#2D3528] rounded-full overflow-hidden">
        <div
          className="h-full bg-[#263622] dark:bg-[#5A8A4A] rounded-full transition-all duration-300"
          style={{ width: `${Math.min(progressPercent, 100)}%` }}
        />
      </div>
      <span className="text-[11px] font-semibold tracking-wider text-[#7A8272] dark:text-[#8D9685] uppercase">
        {t("studentAssessments.multipleChoice")}
      </span>
    </div>
  );
}
