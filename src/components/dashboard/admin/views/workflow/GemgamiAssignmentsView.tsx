"use client";

import React from "react";
import { GemgamiWorkloadItem } from "@/types/admin/workflow";

interface Props {
  reviewers: GemgamiWorkloadItem[];
}

export function GemgamiAssignmentsView({ reviewers }: Props) {
  return (
    <div className="space-y-4">
      <div className="p-4 bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] shadow-sm">
        <h3 className="font-bold text-sm text-[#292907] dark:text-[#ECE9DD] font-bricolage">
          Automatic Ecclesiastical Reviewer Routing
        </h3>
        <p className="text-xs text-[#7E8272] dark:text-[#A6A89B] mt-0.5">
          Courses submitted by clergy or teachers are automatically routed based on theological specialization, active load, and turnaround metrics.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {reviewers.map((rev) => (
          <div
            key={rev.id}
            className="p-4 bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] shadow-sm space-y-3"
          >
            <div className="flex items-center justify-between">
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  rev.status === "Available"
                    ? "bg-[#40572D]/10 text-[#40572D]"
                    : "bg-[#D9A441]/15 text-[#927021]"
                }`}
              >
                {rev.status}
              </span>
              <span className="text-[11px] text-[#7E8272] font-semibold">{rev.activeReviews} Active</span>
            </div>

            <div>
              <h4 className="font-bold text-sm text-[#292907] dark:text-[#ECE9DD]">{rev.reviewerName}</h4>
              <p className="text-xs text-[#7E8272]">{rev.title}</p>
              <p className="text-[11px] text-[#556B3A] dark:text-[#A9DEA5] font-semibold mt-1">
                Domain: {rev.specialization}
              </p>
            </div>

            <div className="pt-2 border-t border-[#E8E6DC]/60 dark:border-[#2A2F22]/60 flex items-center justify-between text-xs text-[#7E8272]">
              <span>Completed: <b>{rev.completedReviews}</b></span>
              <span>Avg: <b>{rev.averageTurnaroundDays}d</b></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
