"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { COMMITTEE_VIEW_PATHS, COMMITTEE_WORKFLOW } from "../mock-data";

export function WorkflowOverview() {
  return (
    <section className="rounded-2xl border border-[#E8E6DC] bg-white p-5 shadow-[0_1px_2px_rgba(41,41,7,0.04)] md:p-6">
      <div className="mb-5 flex items-start justify-between gap-3">
        <h3 className="font-bricolage text-lg font-bold text-[#292907]">Approval Workflow Overview</h3>
        <Link
          href={COMMITTEE_VIEW_PATHS["approval-workflow"]}
          className="shrink-0 text-[13px] font-semibold text-[#556B3A] hover:text-[#292907]"
        >
          Full workflow →
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
        {COMMITTEE_WORKFLOW.map((stage) => (
          <div
            key={stage.id}
            className={cn(
              "rounded-xl border bg-[#FAF9F3] px-3 py-4 text-center",
              stage.selected ? "border-[#D9A441] bg-white shadow-sm" : "border-[#E8E6DC]",
            )}
          >
            <p className="font-bricolage text-[28px] font-bold leading-none text-[#292907]">{stage.count}</p>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] font-semibold text-[#77796E]">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: stage.color }} />
              {stage.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
