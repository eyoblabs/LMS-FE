"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { WorkflowCardItem } from "@/types/gemgami/workflow";
import { cn } from "@/lib/utils";

interface WorkflowKanbanCardProps {
  item: WorkflowCardItem;
  dotColor: string;
}

export function WorkflowKanbanCard({ item, dotColor }: WorkflowKanbanCardProps) {
  const router = useRouter();

  const reviewerInitials = item.reviewerName
    ? item.reviewerName
        .split(" ")
        .map((n) => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "AK";

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => router.push(`/dashboard/gemgami/review/${item.id}`)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          router.push(`/dashboard/gemgami/review/${item.id}`);
        }
      }}
      className="p-4 rounded-xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] hover:border-[#30402C] dark:hover:border-[#D9A441] shadow-2xs hover:shadow-xs transition-all space-y-3 cursor-pointer group text-left"
    >
      {/* Top Meta: Category Tag & Status Dot */}
      <div className="flex items-center justify-between">
        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#FAF9F3] dark:bg-[#20271B] text-[#556B3A] dark:text-[#93A085] border border-[#E8E6DC] dark:border-[#2F3C28]">
          {item.contentTypeName}
        </span>
        <span className={cn("w-2 h-2 rounded-full", dotColor)} />
      </div>

      {/* Title */}
      <h4 className="text-xs font-bold font-bricolage text-[#292907] dark:text-[#ECE9DD] line-clamp-2 leading-snug group-hover:text-[#30402C] dark:group-hover:text-[#D9A441] transition-colors">
        {item.title}
      </h4>

      {/* Submitter & Reviewer Row */}
      <div className="flex items-center justify-between pt-2 border-t border-[#F2EFE8] dark:border-[#252E20] text-[11px]">
        <span className="text-[#77796E] dark:text-[#A8AB9D] truncate max-w-[150px]">
          {item.requesterName}
        </span>

        <div className="flex items-center gap-1 shrink-0">
          <div className="w-5 h-5 rounded-full bg-[#EAE8DE] dark:bg-[#252E20] text-[#30402C] dark:text-[#D9A441] text-[9px] font-bold flex items-center justify-center">
            {reviewerInitials}
          </div>
          <span className="text-[10px] font-medium text-[#77796E] dark:text-[#A8AB9D] truncate max-w-[80px]">
            {item.reviewerName || "Abebe K."}
          </span>
        </div>
      </div>
    </div>
  );
}
