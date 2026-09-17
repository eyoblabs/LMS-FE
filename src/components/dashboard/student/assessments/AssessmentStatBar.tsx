"use client";

import React from "react";
import { AssessmentCard } from "@/types/student";

interface AssessmentStatBarProps {
  card: AssessmentCard;
}

export function AssessmentStatBar({ card }: AssessmentStatBarProps) {
  const stats = [
    { value: card.questionCount, label: "questions" },
    { value: `${card.timeLimitMinutes} min`, label: "time limit" },
    { value: `${card.passingScorePercent}%`, label: "passing score" },
    { value: card.attemptsUsed, label: "attempts" },
  ];

  return (
    <div className="grid grid-cols-4 divide-x divide-[#E8E6DC] dark:divide-[#2D3528] border border-[#E8E6DC] dark:border-[#2D3528] rounded-lg overflow-hidden">
      {stats.map((s) => (
        <div key={s.label} className="py-3 px-3 sm:px-4 text-center">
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
