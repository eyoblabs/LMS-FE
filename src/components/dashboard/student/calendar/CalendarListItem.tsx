"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StudentScheduleEvent } from "@/types/student";

interface CalendarListItemProps {
  item: StudentScheduleEvent;
}

export function CalendarListItem({ item }: CalendarListItemProps) {
  const content = (
    <div className="group flex items-center justify-between p-4 sm:p-5 hover:bg-[#F9FBF6] dark:hover:bg-[#1F271B] transition-colors cursor-pointer">
      <div className="flex items-center gap-4 min-w-0">
        <div className="w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-md bg-[#EEF2E8] dark:bg-[#232B1E] flex items-center justify-center text-xs font-bold text-[#30402C] dark:text-[#A4C294]">
          {item.orderNumber}
        </div>
        <div className="min-w-0">
          <h3 className="text-sm sm:text-base font-semibold text-[#1E231B] dark:text-[#ECEFE6] group-hover:text-[#263622] dark:group-hover:text-[#CBE3B7] transition-colors">
            {item.dateLabel}
          </h3>
          <p className="text-xs text-[#7A8272] dark:text-[#8D9685] mt-0.5 truncate">
            {item.timeLabel} · {item.title}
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
