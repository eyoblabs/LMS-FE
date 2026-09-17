"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StudentLiveClassItem } from "@/types/student";

interface LiveClassCardItemProps {
  item: StudentLiveClassItem;
}

export function LiveClassCardItem({ item }: LiveClassCardItemProps) {
  const getBadgeClasses = (badge: StudentLiveClassItem["statusBadge"]) => {
    switch (badge) {
      case "STARTING SOON":
        return "bg-[#FBF5E6] dark:bg-[#332A18] text-[#8C6B1C] dark:text-[#D9A441]";
      case "LIVE NOW":
        return "bg-[#FDF2F2] dark:bg-[#381E1E] text-[#D93838] dark:text-[#FF8080]";
      case "COMPLETED":
        return "bg-[#F4F3EB] dark:bg-[#242A20] text-[#7A8272] dark:text-[#8D9685]";
      case "UPCOMING":
      default:
        return "bg-[#EFF5EC] dark:bg-[#202E1B] text-[#40572D] dark:text-[#A4C294]";
    }
  };

  return (
    <div className="bg-white dark:bg-[#1A2117] border border-[#E8E6DC] dark:border-[#2D3528] rounded-xl p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-5 transition-colors">
      {/* Date & Time Block */}
      <div className="w-full sm:w-28 md:w-32 shrink-0 space-y-0.5">
        <p className="text-sm font-bold text-[#1E231B] dark:text-[#F3F5EE]">
          {item.scheduledDateLabel}
        </p>
        <p className="text-base font-bold text-[#1E231B] dark:text-[#F3F5EE]">
          {item.scheduledTimeLabel}
        </p>
        <p className="text-xs text-[#7A8272] dark:text-[#8D9685]">
          {item.durationLabel}
        </p>
      </div>

      {/* Vertical Divider Line */}
      <div className="hidden sm:block w-px self-stretch bg-[#E8E6DC] dark:bg-[#2D3528]" />

      {/* Middle Class Info Block */}
      <div className="flex-1 space-y-1">
        <span
          className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase ${getBadgeClasses(
            item.statusBadge
          )}`}
        >
          {item.statusBadge}
        </span>

        <h3 className="text-base sm:text-lg font-bold text-[#1E231B] dark:text-[#F3F5EE] tracking-tight leading-snug">
          {item.title}
        </h3>

        <p className="text-xs text-[#7A8272] dark:text-[#8D9685]">
          {item.moduleSubtitle}
        </p>

        <p className="text-xs text-[#666D5D] dark:text-[#9EA894] pt-0.5">
          {item.teacherName} · {item.location}
        </p>
      </div>

      {/* Right Action CTA */}
      <div className="shrink-0 flex flex-col items-start sm:items-end justify-center">
        {item.roomIsOpen ? (
          <>
            <span className="text-xs font-medium text-[#3D702A] dark:text-[#78B45E] mb-1.5">
              Room is open
            </span>
            <Link
              href={item.roomUrl || `/dashboard/live-classes/${item.id}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#263622] hover:bg-[#1E2B1B] text-white rounded-lg text-xs sm:text-sm font-semibold shadow-xs transition-colors"
            >
              Join class
              <ArrowRight className="w-4 h-4" />
            </Link>
          </>
        ) : (
          <Link
            href={item.roomUrl || `/dashboard/live-classes/${item.id}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#D5D2C7] dark:border-[#384333] bg-white dark:bg-[#1A2117] text-xs sm:text-sm font-medium text-[#292907] dark:text-[#E8EBE3] hover:bg-[#F4F3EB] dark:hover:bg-[#232B1E] transition-colors"
          >
            View details
            <ArrowRight className="w-4 h-4" />
          </Link>
        )}
      </div>
    </div>
  );
}
