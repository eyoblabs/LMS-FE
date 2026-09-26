"use client";

import React from "react";
import { formatStudentNumber, useI18n } from "@/i18n";
import { AssessmentCard } from "@/types/student";

interface AssessmentStatBarProps {
  card: AssessmentCard;
}

export function AssessmentStatBar({ card }: AssessmentStatBarProps) {
  const { t, language } = useI18n();

  const stats = React.useMemo(
    () => [
      {
        id: "questions",
        value: formatStudentNumber(card.questionCount, language),
        label: t("studentAssessments.statQuestions"),
      },
      {
        id: "timeLimit",
        value: t("studentCommon.minutesShort", {
          n: formatStudentNumber(card.timeLimitMinutes, language),
        }),
        label: t("studentAssessments.statTimeLimit"),
      },
      {
        id: "passingScore",
        value: `${formatStudentNumber(card.passingScorePercent, language)}%`,
        label: t("studentAssessments.statPassingScore"),
      },
      {
        id: "attempts",
        value: formatStudentNumber(card.attemptsUsed, language),
        label: t("studentAssessments.statAttempts"),
      },
    ],
    [card, language, t]
  );

  return (
    <div className="grid grid-cols-4 divide-x divide-[#E8E6DC] dark:divide-[#2D3528] border border-[#E8E6DC] dark:border-[#2D3528] rounded-lg overflow-hidden">
      {stats.map((s) => (
        <div key={s.id} className="py-3 px-3 sm:px-4 text-center">
          <p className="text-sm sm:text-base font-bold text-[#1E231B] dark:text-[#F3F5EE]">
            {s.value}
          </p>
          <p className="text-[11px] text-[#7A8272] dark:text-[#8D9685]">
            {s.label}
          </p>
        </div>
      ))}
    </div>
  );
}
