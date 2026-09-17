"use client";

import React from "react";
import { RubricCriterion } from "@/types/student";

interface AssignmentRubricCardProps {
  rubric: RubricCriterion[];
}

export function AssignmentRubricCard({ rubric }: AssignmentRubricCardProps) {
  return (
    <div className="bg-white dark:bg-[#1A2117] border border-[#E8E6DC] dark:border-[#2D3528] rounded-xl p-5 sm:p-6 space-y-4 shadow-xs">
      <div>
        <span className="text-[11px] font-semibold tracking-wider text-[#7A8272] dark:text-[#8D9685] uppercase">
          RUBRIC
        </span>
        <h2 className="text-base sm:text-lg font-bold text-[#1E231B] dark:text-[#F3F5EE] mt-0.5">
          How your work is evaluated
        </h2>
      </div>

      <div className="border-t border-[#E8E6DC] dark:border-[#2D3528] pt-3 divide-y divide-[#F2EFE8] dark:divide-[#252E20]">
        {rubric.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between py-3 first:pt-1 last:pb-1"
          >
            <span className="text-xs sm:text-sm text-[#464D3F] dark:text-[#CBD5C0]">
              {item.title}
            </span>
            <span className="text-xs sm:text-sm font-bold text-[#1E231B] dark:text-[#F3F5EE] shrink-0 pl-3">
              {item.points} pts
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
