"use client";

import React, { useState } from "react";
import { Search, BookCheck, Clock } from "lucide-react";
import { PublishingLogRecord } from "@/types/admin/auditLogs";
import { useI18n, formatNumber, INTL_LOCALE, AUDIT_PUBLISHING_ACTION_KEY } from "@/i18n";

interface Props {
  logs: PublishingLogRecord[];
}

export function PublishingLogsView({ logs }: Props) {
  const [search, setSearch] = useState("");
  const { t, language } = useI18n();

  const filtered = logs.filter(
    (l) =>
      l.courseTitle.toLowerCase().includes(search.toLowerCase()) ||
      l.courseCode.toLowerCase().includes(search.toLowerCase()) ||
      l.teacherName.toLowerCase().includes(search.toLowerCase()) ||
      l.reviewerName.toLowerCase().includes(search.toLowerCase())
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
            placeholder={t("adminAuditLogs.publishing.searchPlaceholder")}
            className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-[#F8F7F0] dark:bg-[#121610] border border-[#E8E6DC] dark:border-[#2A2F22] text-xs text-[#292907] dark:text-[#ECE9DD]"
          />
        </div>
        <div className="text-xs text-[#7E8272] font-semibold">
          {t("adminAuditLogs.publishing.actionsCount", {
            n: formatNumber(filtered.length, language),
          })}
        </div>
      </div>

      <div className="bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0]/80 dark:bg-[#171D12]/80 text-[11px] font-bold text-[#7E8272] dark:text-[#A6A89B] uppercase">
              <th className="py-3 px-4">{t("adminAuditLogs.publishing.course")}</th>
              <th className="py-3 px-4">{t("adminAuditLogs.publishing.instructor")}</th>
              <th className="py-3 px-4">{t("adminAuditLogs.publishing.reviewer")}</th>
              <th className="py-3 px-4">{t("adminAuditLogs.publishing.action")}</th>
              <th className="py-3 px-4">{t("adminAuditLogs.publishing.version")}</th>
              <th className="py-3 px-4">{t("adminAuditLogs.publishing.notes")}</th>
              <th className="py-3 px-4">{t("adminAuditLogs.publishing.date")}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E8E6DC]/60 dark:divide-[#2A2F22]/60 text-xs">
            {filtered.map((l) => (
              <tr key={l.id} className="hover:bg-[#F8F7F0]/50 dark:hover:bg-[#141B12]/50">
                <td className="py-3 px-4">
                  <div className="font-semibold text-[#292907] dark:text-[#ECE9DD]">{l.courseTitle}</div>
                  <div className="text-[10px] font-mono text-[#7E8272]">{l.courseCode}</div>
                </td>
                <td className="py-3 px-4 text-[#292907] dark:text-[#ECE9DD] font-medium">{l.teacherName}</td>
                <td className="py-3 px-4 text-[#556B3A] dark:text-[#A9DEA5] font-medium">{l.reviewerName}</td>
                <td className="py-3 px-4">
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                      l.action === "Published"
                        ? "bg-[#40572D]/10 text-[#40572D]"
                        : l.action === "Approved"
                        ? "bg-[#D9A441]/15 text-[#D9A441]"
                        : "bg-blue-500/10 text-blue-600"
                    }`}
                  >
                    <BookCheck className="w-3 h-3" /> {t(AUDIT_PUBLISHING_ACTION_KEY[l.action])}
                  </span>
                </td>
                <td className="py-3 px-4 font-mono text-[11px] text-[#7E8272]">{l.version}</td>
                <td className="py-3 px-4 text-[#7E8272] max-w-xs truncate">{l.notes || "—"}</td>
                <td className="py-3 px-4 text-[#7E8272]">
                  <div className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {new Date(l.timestamp).toLocaleDateString(INTL_LOCALE[language])}</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
