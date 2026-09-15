"use client";

import Link from "next/link";
import { COMMITTEE_AUDIT, COMMITTEE_VIEW_PATHS } from "../mock-data";
import type { AuditEntry } from "../types";

const TONE_DOT: Record<AuditEntry["tone"], string> = {
  success: "bg-[#22A06B]",
  warning: "bg-[#E07A3D]",
  danger: "bg-[#E24B4A]",
};

export function RecentAuditActivity() {
  return (
    <section className="rounded-2xl border border-[#E8E6DC] bg-white p-5 shadow-[0_1px_2px_rgba(41,41,7,0.04)] md:p-6">
      <div className="mb-4 flex items-start justify-between gap-3">
        <h3 className="font-bricolage text-lg font-bold text-[#292907]">Recent Audit Activity</h3>
        <Link
          href={COMMITTEE_VIEW_PATHS["audit-trail"]}
          className="shrink-0 text-[13px] font-semibold text-[#556B3A] hover:text-[#292907]"
        >
          Full audit trail →
        </Link>
      </div>

      <ul className="divide-y divide-[#F2F1EA]">
        {COMMITTEE_AUDIT.map((entry) => (
          <li key={entry.id} className="flex items-start gap-3 py-3.5 first:pt-0 last:pb-0">
            <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${TONE_DOT[entry.tone]}`} />
            <p className="min-w-0 flex-1 text-[14px] font-medium text-[#292907]">{entry.action}</p>
            <div className="shrink-0 text-right">
              <p className="text-[12px] font-semibold text-[#556B3A]">{entry.actor}</p>
              <p className="text-[11px] text-[#A6A89B]">{entry.time}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
