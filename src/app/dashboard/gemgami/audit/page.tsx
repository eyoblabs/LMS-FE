"use client";

import React from "react";
import { AuditTrailTable } from "@/components/dashboard/gemgami/audit/AuditTrailTable";
import { useI18n } from "@/i18n";
import { ShieldCheck } from "lucide-react";

export default function GemgamiAuditPage() {
  const { t } = useI18n();

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-[#FAF9F5] dark:bg-[#202B1E] border border-[#E8E6DC] dark:border-[#2A2F22] text-[#30402C] dark:text-[#D9A441]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight text-[#292907] dark:text-[#ECE9DD]">
              {t("gemgamiAudit.pageTitle")}
            </h1>
          </div>
          <p className="text-xs text-[#77796E] dark:text-[#A8AB9D]">
            {t("gemgamiAudit.pageSubtitle")}
          </p>
        </div>
      </div>

      {/* Main audit table */}
      <AuditTrailTable />
    </div>
  );
}
