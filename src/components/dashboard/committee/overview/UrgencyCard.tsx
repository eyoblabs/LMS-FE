"use client";

import Link from "next/link";
import { COMMITTEE_VIEW_PATHS } from "../mock-data";

export function UrgencyCard() {
  return (
    <section className="rounded-2xl bg-[#152A21] p-5 text-white shadow-[0_1px_2px_rgba(41,41,7,0.08)] md:p-6">
      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#D9A441]">Requires your input</p>
      <p className="mt-3 font-bricolage text-[28px] font-bold leading-tight tracking-tight">5 items waiting</p>
      <p className="mt-2 text-[13px] text-[#A8AB9D]">Your review queue has pending items due today.</p>
      <Link
        href={COMMITTEE_VIEW_PATHS["review-queue"]}
        className="mt-5 flex h-11 w-full items-center justify-center rounded-xl bg-[#D9A441] text-[13px] font-bold text-[#152A21] transition hover:bg-[#c89435]"
      >
        Start reviewing →
      </Link>
    </section>
  );
}
