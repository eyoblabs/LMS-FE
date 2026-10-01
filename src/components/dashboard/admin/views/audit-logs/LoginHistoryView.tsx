"use client";

import React, { useState } from "react";
import { Search, Monitor, Smartphone, Globe, Clock, CheckCircle2 } from "lucide-react";
import { LoginHistoryRecord } from "@/types/admin/auditLogs";
import { useI18n, formatNumber, INTL_LOCALE, AUDIT_LOGIN_STATUS_KEY } from "@/i18n";

interface Props {
  history: LoginHistoryRecord[];
}

export function LoginHistoryView({ history }: Props) {
  const [search, setSearch] = useState("");
  const { t, language } = useI18n();

  const filtered = history.filter(
    (h) =>
      h.userName.toLowerCase().includes(search.toLowerCase()) ||
      h.userEmail.toLowerCase().includes(search.toLowerCase()) ||
      h.ipAddress.includes(search) ||
      h.location.toLowerCase().includes(search.toLowerCase())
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
            placeholder={t("adminAuditLogs.login.searchPlaceholder")}
            className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-[#F8F7F0] dark:bg-[#121610] border border-[#E8E6DC] dark:border-[#2A2F22] text-xs text-[#292907] dark:text-[#ECE9DD]"
          />
        </div>
        <div className="text-xs text-[#7E8272] font-semibold">
          {t("adminAuditLogs.login.sessionsCount", {
            n: formatNumber(filtered.length, language),
          })}
        </div>
      </div>

      <div className="bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0]/80 dark:bg-[#171D12]/80 text-[11px] font-bold text-[#7E8272] dark:text-[#A6A89B] uppercase">
              <th className="py-3 px-4">{t("adminAuditLogs.login.user")}</th>
              <th className="py-3 px-4">{t("adminAuditLogs.login.role")}</th>
              <th className="py-3 px-4">{t("adminAuditLogs.login.deviceBrowser")}</th>
              <th className="py-3 px-4">{t("adminAuditLogs.login.location")}</th>
              <th className="py-3 px-4">{t("adminAuditLogs.login.ipAddress")}</th>
              <th className="py-3 px-4">{t("adminAuditLogs.login.loginTime")}</th>
              <th className="py-3 px-4">{t("adminAuditLogs.login.status")}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E8E6DC]/60 dark:divide-[#2A2F22]/60 text-xs">
            {filtered.map((h) => (
              <tr key={h.id} className="hover:bg-[#F8F7F0]/50 dark:hover:bg-[#141B12]/50">
                <td className="py-3 px-4">
                  <div className="font-semibold text-[#292907] dark:text-[#ECE9DD]">{h.userName}</div>
                  <div className="text-[11px] text-[#7E8272]">{h.userEmail}</div>
                </td>
                <td className="py-3 px-4">
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#EAE8DD] dark:bg-[#2A3122] text-[#292907] dark:text-[#ECE9DD]">
                    {h.role}
                  </span>
                </td>
                <td className="py-3 px-4 text-[#7E8272]">
                  <div className="flex items-center gap-1.5 font-medium text-[#292907] dark:text-[#ECE9DD]">
                    {h.device.includes("Phone") ? <Smartphone className="w-3.5 h-3.5" /> : <Monitor className="w-3.5 h-3.5" />}
                    {h.device}
                  </div>
                  <div className="text-[11px]">{h.browser}</div>
                </td>
                <td className="py-3 px-4 text-[#7E8272]">
                  <div className="flex items-center gap-1"><Globe className="w-3.5 h-3.5" /> {h.location}</div>
                </td>
                <td className="py-3 px-4 font-mono text-[11px] text-[#7E8272]">{h.ipAddress}</td>
                <td className="py-3 px-4 text-[#7E8272]">
                  <div className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {new Date(h.loginAt).toLocaleTimeString(INTL_LOCALE[language])}</div>
                </td>
                <td className="py-3 px-4">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#40572D]/10 text-[#40572D]">
                    <CheckCircle2 className="w-3 h-3" /> {t(AUDIT_LOGIN_STATUS_KEY[h.status])}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
