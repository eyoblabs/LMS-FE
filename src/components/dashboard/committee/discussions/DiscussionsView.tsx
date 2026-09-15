"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { DISCUSSION_METRICS, DISCUSSION_REPORTS } from "../moderation-mock-data";
import { MetricCards } from "../shared/MetricCards";

const FILTERS = ["All", "Open", "Spam", "Resolved"] as const;

export function DiscussionsView() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");

  const items = DISCUSSION_REPORTS.filter((item) => {
    if (filter === "All") return true;
    if (filter === "Spam") return item.category === "Spam";
    if (filter === "Open") return item.status === "Open";
    return item.status === "Resolved";
  });

  return (
    <div className="flex flex-col gap-6 pb-10">
      <MetricCards items={DISCUSSION_METRICS} />

      <section className="rounded-2xl border border-[#E8E6DC] bg-white p-5 shadow-[0_1px_2px_rgba(41,41,7,0.04)] md:p-6">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="font-bricolage text-lg font-bold text-[#292907]">Reported Content</h3>
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-[12px] font-semibold",
                  filter === item
                    ? "border-[#152A21] bg-[#152A21] text-white"
                    : "border-[#E8E6DC] bg-white text-[#556B3A]",
                )}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {items.map((item) => (
            <article key={item.id} className="rounded-xl border border-[#E8E6DC] bg-[#FAF9F3]/50 p-4 md:p-5">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.08em]">
                <span className="text-[#E07A3D]">{item.category}</span>
                <span className="text-[#D0CFC6]">·</span>
                <span
                  className={cn(
                    item.status === "Open" && "text-[#E24B4A]",
                    item.status === "Resolved" && "text-[#22A06B]",
                    item.status === "Dismissed" && "text-[#77796E]",
                  )}
                >
                  {item.status}
                </span>
              </div>
              <p className="mt-3 text-[14px] font-medium leading-relaxed text-[#292907]">
                &ldquo;{item.quote}&rdquo;
              </p>
              <p className="mt-2 text-[12px] text-[#A6A89B]">
                By {item.author} in {item.thread}. Reported by {item.reporter} on {item.date}.
              </p>
              <p className="mt-1 text-[12px] text-[#77796E]">
                Reason: <span className="font-medium text-[#556B3A]">{item.reason}</span>
              </p>
              {item.status === "Open" && (
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    className="h-9 rounded-lg bg-[#E24B4A] px-3.5 text-[12px] font-bold text-white"
                  >
                    Delete Post
                  </button>
                  <button
                    type="button"
                    className="h-9 rounded-lg border border-[#E8E6DC] bg-white px-3.5 text-[12px] font-semibold text-[#556B3A]"
                  >
                    Dismiss
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
