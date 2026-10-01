"use client";

import React, { useState } from "react";
import { Search, ShieldAlert, ShieldCheck, AlertOctagon, Clock } from "lucide-react";
import { SecurityEventRecord } from "@/types/admin/auditLogs";
import {
  useI18n,
  formatNumber,
  INTL_LOCALE,
  AUDIT_SECURITY_EVENT_TYPE_KEY,
  AUDIT_RESOLUTION_STATUS_KEY,
} from "@/i18n";

interface Props {
  events: SecurityEventRecord[];
}

export function SecurityLogsView({ events }: Props) {
  const [search, setSearch] = useState("");
  const { t, language } = useI18n();

  const filtered = events.filter(
    (e) =>
      e.eventType.toLowerCase().includes(search.toLowerCase()) ||
      e.actorEmail.toLowerCase().includes(search.toLowerCase()) ||
      e.ipAddress.includes(search) ||
      e.details.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="p-3 bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] shadow-sm flex items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#7E8272] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("adminAuditLogs.security.searchPlaceholder")}
            className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-[#F8F7F0] dark:bg-[#121610] border border-[#E8E6DC] dark:border-[#2A2F22] text-xs text-[#292907] dark:text-[#ECE9DD]"
          />
        </div>
        <div className="text-xs text-[#7E8272] font-semibold">
          {t("adminAuditLogs.security.incidentsCount", {
            n: formatNumber(filtered.length, language),
          })}
        </div>
      </div>

      <div className="grid gap-3">
        {filtered.map((e) => (
          <div
            key={e.id}
            className="p-4 bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3 flex-1">
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                  e.severity === "critical"
                    ? "bg-red-500/10 text-red-600"
                    : e.severity === "warning"
                    ? "bg-[#D9A441]/15 text-[#D9A441]"
                    : "bg-blue-500/10 text-blue-600"
                }`}
              >
                {e.severity === "critical" ? <AlertOctagon className="w-5 h-5" /> : <ShieldAlert className="w-5 h-5" />}
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-xs text-[#292907] dark:text-[#ECE9DD]">
                    {t(AUDIT_SECURITY_EVENT_TYPE_KEY[e.eventType])}
                  </h4>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#F8F7F0] dark:bg-[#121610] text-[#7E8272]">
                    {e.ipAddress}
                  </span>
                </div>
                <p className="text-xs text-[#7E8272] dark:text-[#A6A89B]">{e.details}</p>
                <div className="text-[11px] text-[#7E8272] flex items-center gap-2 pt-0.5">
                  <Clock className="w-3 h-3" /> {new Date(e.timestamp).toLocaleString(INTL_LOCALE[language])} ·{" "}
                  {t("adminAuditLogs.security.targetLabel", { email: e.actorEmail })}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end md:self-center">
              <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#40572D]/10 text-[#40572D] flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" /> {t(AUDIT_RESOLUTION_STATUS_KEY[e.resolutionStatus])}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
