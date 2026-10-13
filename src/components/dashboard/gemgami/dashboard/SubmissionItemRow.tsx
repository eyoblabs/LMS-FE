"use client";

import React from "react";
import Link from "next/link";
import { GemgamiSubmissionItem } from "@/types/gemgami/dashboard";
import { cn } from "@/lib/utils";

const CATEGORY_STYLES: Record<string, string> = {
  Course: "bg-[#EEF2E6] text-[#30402C] dark:bg-[#283523] dark:text-[#CDE0BE]",
  Manuscript: "bg-[#FDF6E2] text-[#8C6D1F] dark:bg-[#342C16] dark:text-[#F3DC9B]",
  Lesson: "bg-[#F5EDF8] text-[#6E3682] dark:bg-[#2E1E35] dark:text-[#DDBBEA]",
  Quiz: "bg-[#EAF3FA] text-[#245D8A] dark:bg-[#1C2C38] dark:text-[#A7D0EF]",
  Module: "bg-[#EEF2E6] text-[#30402C] dark:bg-[#283523] dark:text-[#CDE0BE]",
};

interface SubmissionItemRowProps {
  item: GemgamiSubmissionItem;
}

export function SubmissionItemRow({ item }: SubmissionItemRowProps) {
  const isUnderReview = item.status === "under_review";
  const categoryStyle =
    CATEGORY_STYLES[item.category] ||
    "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300";

  return (
    <Link
      href={`/dashboard/gemgami/review?id=${item.id}`}
      className="flex items-center justify-between gap-3 py-3 px-2 border-b border-[#F2EFE8] dark:border-[#252E20] last:border-b-0 hover:bg-[#FAF9F3] dark:hover:bg-[#20271B] rounded-xl transition-colors group"
    >
      <div className="flex items-start gap-3 min-w-0">
        <span
          className={cn(
            "w-2 h-2 rounded-full mt-1.5 shrink-0",
            item.isUrgent
              ? "bg-[#C84B31]"
              : isUnderReview
              ? "bg-[#2563EB]"
              : "bg-[#E08736]"
          )}
        />

        <div className="min-w-0 space-y-0.5">
          <p className="font-semibold text-xs text-[#292907] dark:text-[#ECE9DD] group-hover:text-[#30402C] dark:group-hover:text-[#A4BA99] transition-colors truncate">
            {item.title}
          </p>
          <p className="text-[11px] text-[#77796E] dark:text-[#A8AB9D] truncate">
            {item.requesterName} · {item.category}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <span
          className={cn(
            "px-2.5 py-0.5 text-[10px] font-semibold rounded-full",
            categoryStyle
          )}
        >
          {item.category}
        </span>

        <span
          className={cn(
            "px-2.5 py-0.5 text-[10px] font-semibold rounded-full flex items-center gap-1",
            isUnderReview
              ? "bg-[#DBEAFE] text-[#1D4ED8] dark:bg-[#1E3A8A]/40 dark:text-[#93C5FD]"
              : "bg-[#FEF3C7] text-[#B45309] dark:bg-[#78350F]/40 dark:text-[#FCD34D]"
          )}
        >
          <span
            className={cn(
              "w-1.5 h-1.5 rounded-full",
              isUnderReview ? "bg-[#2563EB]" : "bg-[#D97706]"
            )}
          />
          <span>{isUnderReview ? "Under Review" : "Pending"}</span>
        </span>
      </div>
    </Link>
  );
}
