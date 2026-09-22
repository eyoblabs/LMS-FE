"use client";

import React from "react";

const DAYS_OF_WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

interface TeacherAvailabilityDaysProps {
  weeklyAvailability: string[];
  onToggleDay: (day: string) => void;
}

export function TeacherAvailabilityDays({
  weeklyAvailability,
  onToggleDay,
}: TeacherAvailabilityDaysProps) {
  return (
    <div>
      <label className="block text-xs font-bold text-[#38452E] dark:text-[#C5CEBC] mb-1.5">
        Weekly availability
      </label>
      <div className="grid grid-cols-7 gap-2 sm:gap-2.5">
        {DAYS_OF_WEEK.map((day) => {
          const isSelected = weeklyAvailability.includes(day);
          return (
            <button
              key={day}
              type="button"
              onClick={() => onToggleDay(day)}
              className={`py-2 px-1 text-center rounded-lg text-xs transition-all cursor-pointer border ${
                isSelected
                  ? "bg-[#E2ECD8] dark:bg-[#25391C] text-[#263622] dark:text-[#B1E1A3] border-[#BED6B0] dark:border-[#3B5B2C] font-semibold"
                  : "bg-white dark:bg-[#1A2117] text-[#77796E] dark:text-[#8D9685] border-[#E8E6DC] dark:border-[#2D3528] hover:border-[#B5BDB0]"
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}
