"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { AUDIT_LOGS } from "../moderation-mock-data";

const TONE_DOT = {
  success: "bg-[#22A06B]",
  warning: "bg-[#E07A3D]",
  danger: "bg-[#E24B4A]",
  info: "bg-[#3B82F6]",
} as const;

const TYPES = ["All Types", "Publish", "Revision", "Verify", "Reject", "Schedule", "Moderation"] as const;

export function AuditTrailView() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<(typeof TYPES)[number]>("All Types");

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return AUDIT_LOGS.filter((entry) => {
      const matchesQuery =
        !q ||
        entry.action.toLowerCase().includes(q) ||
        entry.target.toLowerCase().includes(q) ||
        entry.actor.toLowerCase().includes(q);
      if (!matchesQuery) return false;
      if (type === "All Types") return true;
      return entry.action.toLowerCase().includes(type.toLowerCase().slice(0, 5));
    });
  }, [query, type]);

  return (
    <div className="flex flex-col gap-5 pb-10">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A6A89B]" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search actions, targets, reviewers..."
            className="h-11 w-full rounded-xl border border-[#E8E6DC] bg-white pl-10 pr-4 text-[13px] text-[#292907] outline-none ring-[#D9A441]/40 placeholder:text-[#A6A89B] focus:ring-2"
          />
        </div>
        <select
          value={type}
          onChange={(event) => setType(event.target.value as (typeof TYPES)[number])}
          className="h-11 rounded-xl border border-[#E8E6DC] bg-white px-3 text-[13px] font-semibold text-[#556B3A] outline-none"
        >
          {TYPES.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <section className="rounded-2xl border border-[#E8E6DC] bg-white shadow-[0_1px_2px_rgba(41,41,7,0.04)]">
        <ul className="divide-y divide-[#F2F1EA]">
          {items.map((entry) => (
            <li key={entry.id} className="flex gap-4 px-5 py-4 md:px-6">
              <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${TONE_DOT[entry.tone]}`} />
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-semibold text-[#292907]">
                  {entry.action}: <span className="font-medium">{entry.target}</span>
                </p>
                <p className="mt-1 text-[12px] text-[#A6A89B]">
                  {entry.actor} · {entry.time}
                </p>
                <p className="mt-2 rounded-lg border border-[#E8E6DC] bg-[#FAF9F3] px-3 py-2 text-[12px] text-[#556B3A]">
                  {entry.comment}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
