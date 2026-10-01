"use client";

import React, { useState } from "react";
import { Search, Clock, CheckCircle2, AlertTriangle, Filter } from "lucide-react";
import { AuditLogItem } from "@/types/admin/auditLogs";
import {
  useI18n,
  INTL_LOCALE,
  AUDIT_ACTOR_ROLE_FILTER_KEY,
  AUDIT_ACTOR_ROLE_KEY,
  AUDIT_ACTIVITY_STATUS_KEY,
} from "@/i18n";

interface Props {
  activities: AuditLogItem[];
}

export function AllActivitiesView({ activities }: Props) {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("ALL");
  const { t, language } = useI18n();

  const filtered = activities.filter((act) => {
    const matchSearch =
      act.action.toLowerCase().includes(search.toLowerCase()) ||
      act.actorName.toLowerCase().includes(search.toLowerCase()) ||
      act.actorEmail.toLowerCase().includes(search.toLowerCase()) ||
      act.targetResource.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === "ALL" || act.actorRole === roleFilter;
    return matchSearch && matchRole;
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3 bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] shadow-sm">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#7E8272] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("adminAuditLogs.activities.searchPlaceholder")}
            className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-[#F8F7F0] dark:bg-[#121610] border border-[#E8E6DC] dark:border-[#2A2F22] text-xs text-[#292907] dark:text-[#ECE9DD]"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-3.5 h-3.5 text-[#7E8272]" />
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="text-xs bg-[#F8F7F0] dark:bg-[#121610] border border-[#E8E6DC] dark:border-[#2A2F22] rounded-lg px-2.5 py-1.5 text-[#292907] dark:text-[#ECE9DD]"
          >
            <option value="ALL">{t(AUDIT_ACTOR_ROLE_FILTER_KEY.ALL)}</option>
            <option value="Admin">{t(AUDIT_ACTOR_ROLE_KEY.Admin)}</option>
            <option value="Teacher">{t(AUDIT_ACTOR_ROLE_KEY.Teacher)}</option>
            <option value="Gemgami">{t(AUDIT_ACTOR_ROLE_KEY.Gemgami)}</option>
            <option value="Student">{t(AUDIT_ACTOR_ROLE_KEY.Student)}</option>
            <option value="System">{t(AUDIT_ACTOR_ROLE_KEY.System)}</option>
          </select>
        </div>
      </div>

      <div className="bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0]/80 dark:bg-[#171D12]/80 text-[11px] font-bold text-[#7E8272] dark:text-[#A6A89B] uppercase">
              <th className="py-3 px-4">{t("adminAuditLogs.activities.timestamp")}</th>
              <th className="py-3 px-4">{t("adminAuditLogs.activities.actor")}</th>
              <th className="py-3 px-4">{t("adminAuditLogs.activities.action")}</th>
              <th className="py-3 px-4">{t("adminAuditLogs.activities.targetResource")}</th>
              <th className="py-3 px-4">{t("adminAuditLogs.activities.ipAddress")}</th>
              <th className="py-3 px-4">{t("adminAuditLogs.activities.status")}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E8E6DC]/60 dark:divide-[#2A2F22]/60 text-xs">
            {filtered.map((item) => (
              <tr key={item.id} className="hover:bg-[#F8F7F0]/50 dark:hover:bg-[#141B12]/50">
                <td className="py-3 px-4 text-[#7E8272]">
                  <div className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {new Date(item.timestamp).toLocaleString(INTL_LOCALE[language])}</div>
                </td>
                <td className="py-3 px-4">
                  <div className="font-semibold text-[#292907] dark:text-[#ECE9DD]">{item.actorName}</div>
                  <div className="text-[11px] text-[#7E8272]">{t(AUDIT_ACTOR_ROLE_KEY[item.actorRole])} · {item.actorEmail}</div>
                </td>
                <td className="py-3 px-4 font-medium text-[#292907] dark:text-[#ECE9DD]">{item.action}</td>
                <td className="py-3 px-4 font-mono text-[11px] text-[#556B3A] dark:text-[#A9DEA5]">{item.targetResource}</td>
                <td className="py-3 px-4 text-[#7E8272] font-mono text-[11px]">{item.ipAddress}</td>
                <td className="py-3 px-4">
                  {item.status === "Success" ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#40572D]/10 text-[#40572D]"><CheckCircle2 className="w-3 h-3" /> {t(AUDIT_ACTIVITY_STATUS_KEY.Success)}</span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-red-500/10 text-red-600"><AlertTriangle className="w-3 h-3" /> {t(AUDIT_ACTIVITY_STATUS_KEY[item.status])}</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
