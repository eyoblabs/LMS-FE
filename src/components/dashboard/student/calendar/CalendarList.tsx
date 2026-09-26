"use client";

import React from "react";
import { useI18n } from "@/i18n";
import { StudentScheduleEvent } from "@/types/student";
import { CalendarListItem } from "./CalendarListItem";

interface CalendarListProps {
  events: StudentScheduleEvent[];
}

export function CalendarList({ events }: CalendarListProps) {
  const { t } = useI18n();

  if (!events || events.length === 0) {
    return (
      <div className="p-8 text-center text-sm text-[#7A8272] dark:text-[#8D9685] bg-white dark:bg-[#1A2117] border border-[#E8E6DC] dark:border-[#2D3528] rounded-xl">
        {t("studentCalendar.empty")}
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-[#1A2117] border border-[#E8E6DC] dark:border-[#2D3528] rounded-xl divide-y divide-[#E8E6DC] dark:divide-[#2D3528] overflow-hidden shadow-xs">
      {events.map((event) => (
        <CalendarListItem key={event.id} item={event} />
      ))}
    </div>
  );
}
