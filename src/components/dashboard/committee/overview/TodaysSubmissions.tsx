"use client";

import Link from "next/link";
import { COMMITTEE_SUBMISSIONS, COMMITTEE_VIEW_PATHS } from "../mock-data";
import type { CommitteeSubmission } from "../types";

const STATUS_STYLE: Record<
  CommitteeSubmission["status"],
  { dot: string; label: string }
> = {
  pending: { dot: "bg-[#E07A3D]", label: "Pending" },
  "under-review": { dot: "bg-[#3B82F6]", label: "Under Review" },
};

export function TodaysSubmissions() {
  return (
    <section className="rounded-2xl border border-[#E8E6DC] bg-white p-5 shadow-[0_1px_2px_rgba(41,41,7,0.04)] md:p-6">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-bricolage text-lg font-bold text-[#292907]">Today&apos;s Submissions</h3>
          <p className="mt-0.5 text-[12px] text-[#A6A89B]">5 items submitted July 30</p>
        </div>
        <Link
          href={COMMITTEE_VIEW_PATHS["review-queue"]}
          className="shrink-0 text-[13px] font-semibold text-[#556B3A] hover:text-[#292907]"
        >
          View all →
        </Link>
      </div>

      <ul className="divide-y divide-[#F2F1EA]">
        {COMMITTEE_SUBMISSIONS.map((item) => {
          const status = STATUS_STYLE[item.status];
          return (
            <li key={item.id} className="group relative flex items-center gap-3 py-3.5 first:pt-0 last:pb-0">
              <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${status.dot}`} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[14px] font-semibold text-[#292907]">{item.title}</p>
                <p className="truncate text-[12px] text-[#A6A89B]">
                  {item.author} · {item.topic}
                </p>
              </div>
              <span className="hidden rounded-md border border-[#E8E6DC] bg-[#FAF9F3] px-2 py-1 text-[11px] font-semibold text-[#556B3A] sm:inline">
                {item.kind}
              </span>
              <span className="flex items-center gap-1.5 text-[12px] font-medium text-[#77796E]">
                <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
                {status.label}
              </span>
              <span className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 rounded-md bg-[#152A21] px-2.5 py-1 text-[11px] font-semibold text-white group-hover:sm:block">
                Preview
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
