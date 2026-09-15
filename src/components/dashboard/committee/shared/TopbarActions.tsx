"use client";

import { ChevronDown } from "lucide-react";

export function AnalyticsRangeAction() {
  return (
    <button
      type="button"
      className="hidden h-9 items-center gap-1.5 rounded-lg border border-[#E8E6DC] bg-white px-3 text-[12px] font-semibold text-[#556B3A] sm:inline-flex"
    >
      Last 30 days
      <ChevronDown className="h-3.5 w-3.5" />
    </button>
  );
}

export function AuditExportAction() {
  return (
    <button
      type="button"
      className="h-9 rounded-lg border border-[#E8E6DC] bg-white px-3 text-[12px] font-semibold text-[#556B3A]"
    >
      Export CSV
    </button>
  );
}

export function NotificationsMarkReadAction() {
  return (
    <button type="button" className="text-[12px] font-semibold text-[#556B3A] hover:text-[#292907]">
      Mark all read
    </button>
  );
}
