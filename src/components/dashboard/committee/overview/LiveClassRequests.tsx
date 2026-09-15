"use client";

import Link from "next/link";
import { Play } from "lucide-react";
import { COMMITTEE_LIVE_CLASSES, COMMITTEE_VIEW_PATHS } from "../mock-data";

export function LiveClassRequests() {
  return (
    <section className="rounded-2xl border border-[#E8E6DC] bg-white p-5 shadow-[0_1px_2px_rgba(41,41,7,0.04)] md:p-6">
      <div className="mb-4 flex items-start justify-between gap-3">
        <h3 className="font-bricolage text-lg font-bold text-[#292907]">Live Class Requests</h3>
        <Link
          href={COMMITTEE_VIEW_PATHS["live-classes"]}
          className="shrink-0 text-[13px] font-semibold text-[#556B3A] hover:text-[#292907]"
        >
          View all →
        </Link>
      </div>

      <ul className="space-y-3">
        {COMMITTEE_LIVE_CLASSES.map((item) => (
          <li key={item.id} className="flex items-start gap-3">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E8E6DC] bg-[#FAF9F3] text-[#556B3A]">
              <Play className="h-3.5 w-3.5 fill-current" />
            </div>
            <div className="min-w-0">
              <p className="text-[13px] font-semibold leading-snug text-[#292907]">{item.title}</p>
              <p className="mt-0.5 text-[12px] text-[#A6A89B]">
                {item.instructor} · {item.dateLabel}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
