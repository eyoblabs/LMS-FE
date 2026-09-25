"use client";

import React from "react";
import { Clock, ShieldCheck, CheckCircle2, AlertCircle, Eye } from "lucide-react";
import { ModerationItem } from "@/types/teacher";

interface GemgamiReviewQueueTableProps {
  items: ModerationItem[];
  isLoading: boolean;
  onOpenReview: (item: ModerationItem) => void;
}

export function GemgamiReviewQueueTable({ items, isLoading, onOpenReview }: GemgamiReviewQueueTableProps) {
  if (isLoading && items.length === 0) {
    return (
      <div className="p-8 text-center bg-white dark:bg-[#1C2618] rounded-2xl border border-[#EBE8DC] dark:border-[#2C3826]">
        <div className="inline-block w-6 h-6 border-2 border-[#30402C] border-t-transparent rounded-full animate-spin mb-2" />
        <p className="text-xs text-[#7A8272] dark:text-[#9DA694]">Loading theological review queue...</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="p-10 text-center bg-white dark:bg-[#1C2618] rounded-2xl border border-[#EBE8DC] dark:border-[#2C3826]">
        <CheckCircle2 className="w-8 h-8 text-[#4E7745] mx-auto mb-2" />
        <h4 className="text-sm font-bold text-[#1E281C] dark:text-[#ECE9DD]">Theological Queue Clear</h4>
        <p className="text-xs text-[#7A8272] dark:text-[#9DA694] mt-1 max-w-sm mx-auto">
          All submitted manuscripts and courses have been reviewed. New submissions from instructors will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-[#1C2618] rounded-2xl border border-[#EBE8DC] dark:border-[#2C3826] overflow-hidden shadow-xs">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#EBE8DC] dark:border-[#2C3826] bg-[#FAF9F5] dark:bg-[#182114] text-[11px] font-bold text-[#7A8272] dark:text-[#9DA694] uppercase tracking-wider">
              <th className="px-5 py-3.5">Submission & Type</th>
              <th className="px-5 py-3.5">Submitting Scholar</th>
              <th className="px-5 py-3.5">Date</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5 text-right">Evaluation</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EBE8DC] dark:divide-[#2C3826] text-xs">
            {items.map((item) => {
              const isApproved = item.status === "approved";
              const isRejected = item.status === "rejected";
              const isPending = !isApproved && !isRejected;

              return (
                <tr key={item.id} className="hover:bg-black/[0.015] dark:hover:bg-white/[0.015] transition-colors">
                  <td className="px-5 py-4">
                    <div className="font-semibold text-[#1E281C] dark:text-[#ECE9DD]">
                      {item.contentTypeName || item.contentType || "Orthodox Curriculum Module"}
                    </div>
                    <div className="text-[11px] text-[#7A8272] dark:text-[#9DA694] flex items-center gap-1.5 mt-0.5">
                      <span className="uppercase text-[9px] font-bold px-1.5 py-0.5 bg-[#F4F3EE] dark:bg-[#253221] rounded">
                        {item.contentType || "Course"}
                      </span>
                      <span>Ref: #{item.id.slice(0, 8)}</span>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-[#292907] dark:text-[#ECE9DD]">
                    <span className="font-medium">{item.requesterName || "Faculty Instructor"}</span>
                  </td>

                  <td className="px-5 py-4 text-[#7A8272] dark:text-[#9DA694]">
                    <div className="flex items-center gap-1 text-[11px]">
                      <Clock className="w-3 h-3" />
                      {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : "Recent"}
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    {isApproved && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#EAF1E7] text-[#2C5228] dark:bg-[#253520] dark:text-[#A9DEA5]">
                        <ShieldCheck className="w-3 h-3" /> Approved
                      </span>
                    )}
                    {isRejected && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-300">
                        <AlertCircle className="w-3 h-3" /> Needs Revision
                      </span>
                    )}
                    {isPending && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#F6EEDF] text-[#936417] dark:bg-[#342D1C] dark:text-[#E4BA65]">
                        <Clock className="w-3 h-3" /> Awaiting Review
                      </span>
                    )}
                  </td>

                  <td className="px-5 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => onOpenReview(item)}
                      className="px-3 py-1.5 bg-[#F6F5F0] hover:bg-[#EBE8DC] dark:bg-[#222E1E] dark:hover:bg-[#2B3B26] text-[#292907] dark:text-[#ECE9DD] rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#7A8272]" />
                      Audit
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
