"use client";

import React from "react";
import { useI18n } from "@/i18n";

interface QuizSchedulingFieldsProps {
  scheduleDate: string;
  setScheduleDate: (date: string) => void;
  scheduleTime: string;
  setScheduleTime: (time: string) => void;
}

export function QuizSchedulingFields({
  scheduleDate,
  setScheduleDate,
  scheduleTime,
  setScheduleTime,
}: QuizSchedulingFieldsProps) {
  const { t } = useI18n();
  return (
    <div className="pt-2 border-t border-[#E8E6DC] space-y-2">
      <label className="block text-xs font-bold text-[#38452E]">{t("quizzes.scheduling")}</label>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          type="date"
          value={scheduleDate}
          onChange={(e) => setScheduleDate(e.target.value)}
          className="w-full px-3.5 py-2.5 border border-[#C9D1B9] rounded-xl text-xs bg-white focus:outline-none focus:ring-2 focus:ring-[#30402C]"
        />
        <input
          type="time"
          value={scheduleTime}
          onChange={(e) => setScheduleTime(e.target.value)}
          className="w-full px-3.5 py-2.5 border border-[#C9D1B9] rounded-xl text-xs bg-white focus:outline-none focus:ring-2 focus:ring-[#30402C]"
        />
      </div>
    </div>
  );
}
