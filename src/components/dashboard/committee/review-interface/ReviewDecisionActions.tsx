"use client";

import { Check, RotateCcw, X } from "lucide-react";

export function ReviewDecisionActions() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#22A06B] px-3 text-[12px] font-bold text-white transition hover:bg-[#1b8558]"
      >
        <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
        Approve
      </button>
      <button
        type="button"
        className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#E07A3D] px-3 text-[12px] font-bold text-white transition hover:bg-[#c96830]"
      >
        <RotateCcw className="h-3.5 w-3.5" strokeWidth={2.5} />
        Request Revision
      </button>
      <button
        type="button"
        className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#E24B4A] px-3 text-[12px] font-bold text-white transition hover:bg-[#c93c3b]"
      >
        <X className="h-3.5 w-3.5" strokeWidth={2.5} />
        Reject
      </button>
    </div>
  );
}
