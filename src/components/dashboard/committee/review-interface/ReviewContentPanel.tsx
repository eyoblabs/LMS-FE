"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { REVIEW_DOC } from "../review-mock-data";

const TABS = ["Content", "Compare Versions", "Annotations (2)", "Revision History"] as const;

export function ReviewContentPanel() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Content");

  return (
    <section className="rounded-2xl border border-[#E8E6DC] bg-white shadow-[0_1px_2px_rgba(41,41,7,0.04)]">
      <div className="border-b border-[#E8E6DC] px-5 py-5 md:px-6">
        <div className="flex flex-wrap items-center gap-2 text-[12px]">
          <span className="rounded-md border border-[#E8E6DC] bg-[#FAF9F3] px-2 py-0.5 font-semibold text-[#556B3A]">
            {REVIEW_DOC.kind}
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium text-[#77796E]">
            <span className="h-2 w-2 rounded-full bg-[#3B82F6]" />
            Under Review
          </span>
          <span className="ml-auto text-[12px] text-[#A6A89B]">
            Assigned: <span className="font-semibold text-[#556B3A]">{REVIEW_DOC.reviewer}</span>
          </span>
        </div>
        <h2 className="mt-3 font-bricolage text-2xl font-bold tracking-tight text-[#292907]">
          {REVIEW_DOC.title}
        </h2>
        <p className="mt-1 text-[13px] text-[#A6A89B]">
          Submitted by {REVIEW_DOC.author} · {REVIEW_DOC.topic} · {REVIEW_DOC.submittedAt}
        </p>
      </div>

      <div className="flex gap-1 overflow-x-auto border-b border-[#E8E6DC] px-3">
        {TABS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setTab(item)}
            className={cn(
              "shrink-0 border-b-2 px-3 py-3 text-[13px] font-semibold transition-colors",
              tab === item
                ? "border-[#D9A441] text-[#292907]"
                : "border-transparent text-[#A6A89B] hover:text-[#556B3A]",
            )}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="space-y-6 px-5 py-6 md:px-6">
        {tab === "Content" ? (
          <>
            <div>
              <h3 className="font-bricolage text-base font-bold text-[#292907]">Module Overview</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[#556B3A]">{REVIEW_DOC.overview}</p>
            </div>

            <div>
              <h3 className="font-bricolage text-base font-bold text-[#292907]">
                {REVIEW_DOC.sections[0].heading}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[#556B3A]">
                {REVIEW_DOC.sections[0].body}
              </p>
            </div>

            <aside className="rounded-xl border border-[#E8E0C8] bg-[#FBF6EA] px-4 py-3.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#D9A441]">
                Reviewer note
              </p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#556B3A]">{REVIEW_DOC.note}</p>
            </aside>

            <div>
              <h3 className="font-bricolage text-base font-bold text-[#292907]">
                {REVIEW_DOC.sections[1].heading}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[#556B3A]">
                {REVIEW_DOC.sections[1].body}
              </p>
            </div>
          </>
        ) : (
          <p className="text-[14px] text-[#A6A89B]">{tab} panel — mock placeholder.</p>
        )}
      </div>
    </section>
  );
}
