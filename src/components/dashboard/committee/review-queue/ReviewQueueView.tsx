"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { TypeFilterChips } from "../shared/TypeFilterChips";
import { CONTENT_FILTERS, QUEUE_ITEMS } from "../review-mock-data";
import type { ContentKind } from "../types";
import { QueueCard } from "./QueueCard";

export function ReviewQueueView() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"All" | ContentKind>("All");

  const counts = useMemo(() => {
    const next: Partial<Record<"All" | ContentKind, number>> = { All: QUEUE_ITEMS.length };
    for (const item of QUEUE_ITEMS) {
      next[item.kind] = (next[item.kind] || 0) + 1;
    }
    return next;
  }, []);

  const items = QUEUE_ITEMS.filter((item) => {
    const matchesFilter = filter === "All" || item.kind === filter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.author.toLowerCase().includes(q);
    return matchesFilter && matchesQuery;
  });

  return (
    <div className="flex flex-col gap-5 pb-10">
      <div className="relative max-w-xl">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A6A89B]" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by title or author..."
          className="h-11 w-full rounded-xl border border-[#E8E6DC] bg-white pl-10 pr-4 text-[13px] text-[#292907] outline-none ring-[#D9A441]/40 placeholder:text-[#A6A89B] focus:ring-2"
        />
      </div>

      <TypeFilterChips
        options={CONTENT_FILTERS}
        value={filter}
        counts={counts}
        onChange={setFilter}
      />

      <div className="flex flex-col gap-4">
        {items.map((item) => (
          <QueueCard key={item.id} item={item} />
        ))}
        {items.length === 0 && (
          <p className="rounded-2xl border border-dashed border-[#E8E6DC] bg-white px-5 py-10 text-center text-[14px] text-[#A6A89B]">
            No items match your filters.
          </p>
        )}
      </div>
    </div>
  );
}
