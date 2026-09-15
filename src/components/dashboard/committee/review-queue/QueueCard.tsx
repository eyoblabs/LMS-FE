"use client";

import Link from "next/link";
import { COMMITTEE_VIEW_PATHS } from "../mock-data";
import { KIND_COLOR } from "../review-mock-data";
import type { QueueItem } from "../types";

const STATUS: Record<QueueItem["status"], { label: string; dot: string }> = {
  pending: { label: "Pending", dot: "bg-[#D9A441]" },
  "under-review": { label: "Under Review", dot: "bg-[#3B82F6]" },
};

interface QueueCardProps {
  item: QueueItem;
}

export function QueueCard({ item }: QueueCardProps) {
  const status = STATUS[item.status];

  return (
    <article className="rounded-2xl border border-[#E8E6DC] bg-white p-5 shadow-[0_1px_2px_rgba(41,41,7,0.04)]">
      <div className="flex flex-wrap items-center gap-2 text-[12px]">
        <span className={`font-bold ${KIND_COLOR[item.kind]}`}>{item.kind}</span>
        <span className="text-[#D0CFC6]">·</span>
        <span className="inline-flex items-center gap-1.5 font-medium text-[#77796E]">
          <span className={`h-2 w-2 rounded-full ${status.dot}`} />
          {status.label}
        </span>
        <span className="ml-auto text-[#A6A89B]">{item.time}</span>
      </div>

      <h3 className="mt-3 font-bricolage text-[17px] font-bold leading-snug text-[#292907]">
        {item.title}
      </h3>
      <p className="mt-1 text-[13px] text-[#A6A89B]">
        {item.author} · {item.topic}
      </p>

      {item.note && (
        <div className="mt-3 rounded-xl border border-[#E8E0C8] bg-[#FBF6EA] px-3.5 py-3">
          <p className="text-[13px] text-[#556B3A]">{item.note}</p>
          {item.revisionCount !== undefined && (
            <p className="mt-1 text-[12px] font-semibold text-[#E07A3D]">
              {item.revisionCount} revision requested.
            </p>
          )}
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Link
          href={COMMITTEE_VIEW_PATHS["review-interface"]}
          className="inline-flex h-10 items-center justify-center rounded-xl bg-[#152A21] px-4 text-[13px] font-bold text-white transition hover:bg-[#1f3a2d]"
        >
          Start Review
        </Link>
        <button
          type="button"
          className="inline-flex h-10 items-center justify-center rounded-xl border border-[#E8E6DC] bg-white px-4 text-[13px] font-semibold text-[#556B3A] transition hover:bg-[#FAF9F3]"
        >
          Details
        </button>
      </div>
    </article>
  );
}
