"use client";

import { useMemo, useState } from "react";
import { TypeFilterChips } from "../shared/TypeFilterChips";
import { CONTENT_FILTERS, WORKFLOW_CARDS, WORKFLOW_COLUMNS } from "../review-mock-data";
import type { ContentKind } from "../types";
import { WorkflowCard } from "./WorkflowCard";

export function ApprovalWorkflowView() {
  const [filter, setFilter] = useState<"All" | ContentKind>("All");

  const cards = useMemo(
    () => WORKFLOW_CARDS.filter((card) => filter === "All" || card.kind === filter),
    [filter],
  );

  return (
    <div className="flex flex-col gap-5 pb-10">
      <TypeFilterChips options={CONTENT_FILTERS} value={filter} onChange={setFilter} />

      <div className="flex gap-4 overflow-x-auto pb-2">
        {WORKFLOW_COLUMNS.map((column) => {
          const columnCards = cards.filter((card) => card.status === column.id);
          return (
            <section
              key={column.id}
              className="flex w-[220px] shrink-0 flex-col rounded-2xl border border-[#E8E6DC] bg-[#FAF9F3]/80"
            >
              <header className="flex items-center gap-2 border-b border-[#E8E6DC] px-3 py-3">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: column.color }} />
                <h3 className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#556B3A]">
                  {column.label}
                </h3>
                <span className="ml-auto rounded-full bg-white px-1.5 py-0.5 text-[10px] font-bold text-[#77796E]">
                  {columnCards.length}
                </span>
              </header>
              <div className="flex flex-col gap-2.5 p-2.5 min-h-[160px]">
                {columnCards.map((card) => (
                  <WorkflowCard key={card.id} card={card} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
