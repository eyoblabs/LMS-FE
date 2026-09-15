"use client";

import { usePathname } from "next/navigation";
import { COMMITTEE_NAV, viewFromPathname } from "@/components/dashboard/committee";

export default function CommitteeViewStubPage() {
  const pathname = usePathname();
  const view = viewFromPathname(pathname);
  const label =
    COMMITTEE_NAV.flatMap((group) => group.items).find((item) => item.view === view)?.label ||
    "Section";

  return (
    <div className="rounded-2xl border border-[#E8E6DC] bg-white p-8 shadow-[0_1px_2px_rgba(41,41,7,0.04)]">
      <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#A6A89B]">Gemgami</p>
      <h2 className="mt-2 font-bricolage text-2xl font-bold text-[#292907]">{label}</h2>
      <p className="mt-2 max-w-lg text-[14px] text-[#77796E]">
        Placeholder for the {label.toLowerCase()} screen. Dashboard overview is ready; this route is
        wired for navigation while we build the rest.
      </p>
    </div>
  );
}
