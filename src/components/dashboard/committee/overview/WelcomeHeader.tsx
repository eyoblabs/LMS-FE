"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { useAuthStore } from "@/stores/authStore";
import { COMMITTEE_VIEW_PATHS } from "../mock-data";

export function WelcomeHeader() {
  const name = useAuthStore((s) => s.user?.name || "Abebe Kebede");
  const firstName = name.split(" ")[0] || "Abebe";

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h2 className="font-bricolage text-3xl font-bold tracking-tight text-[#292907] md:text-[34px]">
          Selam, {firstName}{" "}
          <span aria-hidden className="inline-block">
            ✨
          </span>
        </h2>
        <p className="mt-1.5 text-[14px] text-[#77796E]">
          Here is today&apos;s review activity for the Gemgami committee.
        </p>
      </div>
      <Link
        href={COMMITTEE_VIEW_PATHS["review-queue"]}
        className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#D9A441] px-5 text-[13px] font-bold text-[#152A21] transition hover:bg-[#c89435]"
      >
        <Plus className="h-4 w-4" strokeWidth={2.5} />
        Start Reviewing
      </Link>
    </div>
  );
}
