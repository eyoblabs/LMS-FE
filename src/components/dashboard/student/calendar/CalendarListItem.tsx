"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/i18n";
import type { TranslationKey } from "@/i18n";
import { StudentScheduleEvent } from "@/types/student";

interface CalendarListItemProps {
  item: StudentScheduleEvent;
}

export function CalendarListItem({ item }: CalendarListItemProps) {
  const { t } = useI18n();

  // dateLabel/title arrive as English strings from the store. Map the seed values
  // the dictionary covers; anything else falls through untranslated.
  const dateLabelKeys = React.useMemo<Record<string, TranslationKey>>(
    () => ({
      Today: "studentCalendar.dateToday",
      Tomorrow: "studentCalendar.dateTomorrow",
    }),
    []
  );
  const titleKeys = React.useMemo<Record<string, TranslationKey>>(
    () => ({
      "Qene Composition live class": "studentCalendar.eventQeneClass",
      "Grammar assignment due": "studentCalendar.eventGrammarDue",
      "Ge'ez oral examination": "studentCalendar.eventOralExam",
    }),
    []
  );

  const dateLabelKey = dateLabelKeys[item.dateLabel];
  // TODO(i18n): dateLabel has no ISO counterpart on StudentScheduleEvent, so
  // labels outside Today/Tomorrow (e.g. "Aug 05") cannot use formatStudentDate.
  const dateText = dateLabelKey ? t(dateLabelKey) : item.dateLabel;
  // TODO(i18n): timeLabel is pre-formatted English ("10:00 AM") with no ISO
  // start time on the type, so formatStudentTime cannot be applied.
  const timeText = item.timeLabel;
  const titleKey = titleKeys[item.title];
  // TODO(i18n): event titles outside the three mapped seeds render untranslated.
  const titleText = titleKey ? t(titleKey) : item.title;

  const content = (
    <div className="group flex items-center justify-between p-4 sm:p-5 hover:bg-[#F9FBF6] dark:hover:bg-[#1F271B] transition-colors cursor-pointer">
      <div className="flex items-center gap-4 min-w-0">
        <div className="w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-md bg-[#EEF2E8] dark:bg-[#232B1E] flex items-center justify-center text-xs font-bold text-[#30402C] dark:text-[#A4C294]">
          {item.orderNumber}
        </div>
        <div className="min-w-0">
          <h3 className="text-sm sm:text-base font-semibold text-[#1E231B] dark:text-[#ECEFE6] group-hover:text-[#263622] dark:group-hover:text-[#CBE3B7] transition-colors">
            {dateText}
          </h3>
          <p className="text-xs text-[#7A8272] dark:text-[#8D9685] mt-0.5 truncate">
            {timeText} · {titleText}
          </p>
        </div>
      </div>

      <div className="shrink-0 pl-3">
        <ArrowRight className="w-4 h-4 text-[#9EA695] group-hover:text-[#263622] dark:group-hover:text-[#E8ECE2] group-hover:translate-x-0.5 transition-all" />
      </div>
    </div>
  );

  if (item.linkHref) {
    return <Link href={item.linkHref}>{content}</Link>;
  }

  return content;
}
