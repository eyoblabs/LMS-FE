"use client";

import React from "react";
import { useAdminReportsStore } from "@/stores/admin/useAdminReportsStore";
import { Award, Clock, CheckCircle2, ShieldAlert } from "lucide-react";
import { useI18n, formatNumber } from "@/i18n";

export function GemgamiReportsView() {
  const { gemgami } = useAdminReportsStore();
  const { t, language } = useI18n();
  const num = (value: number) => formatNumber(value, language);

  return (
    <div className="bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] overflow-hidden shadow-sm">
      <div className="p-4 border-b border-[#E8E6DC] dark:border-[#2A2F22] flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-[#292907] dark:text-[#ECE9DD]">{t("adminReports.gemgami.title")}</h3>
          <p className="text-xs text-[#7E8272]">{t("adminReports.gemgami.subtitle")}</p>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400">
          {t("adminReports.gemgami.activeReviewers", { n: num(gemgami.length) })}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0]/80 dark:bg-[#171D12]/80 text-[11px] font-bold text-[#7E8272] dark:text-[#A6A89B] uppercase">
              <th className="py-3 px-4">{t("adminReports.gemgami.reviewer")}</th>
              <th className="py-3 px-4">{t("adminReports.gemgami.completedAudits")}</th>
              <th className="py-3 px-4">{t("adminReports.gemgami.avgTurnaroundSla")}</th>
              <th className="py-3 px-4">{t("adminReports.gemgami.contentAcceptance")}</th>
              <th className="py-3 px-4">{t("adminReports.gemgami.activeQueue")}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E8E6DC]/60 dark:divide-[#2A2F22]/60">
            {gemgami.map((g) => (
              <tr key={g.reviewerId} className="hover:bg-[#F8F7F0]/50 dark:hover:bg-[#141B12]/50">
                <td className="py-3 px-4">
                  <div className="font-semibold text-[#292907] dark:text-[#ECE9DD]">{g.name}</div>
                  <div className="text-[11px] text-[#7E8272]">{g.email}</div>
                </td>
                <td className="py-3 px-4 font-semibold text-[#292907] dark:text-[#ECE9DD]">
                  <div className="flex items-center gap-1.5"><Award className="w-3.5 h-3.5 text-[#556B3A]" /> {t("adminReports.gemgami.auditsCount", { n: num(g.reviewsCompleted) })}</div>
                </td>
                <td className="py-3 px-4 text-[#7E8272]">
                  <div className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-[#D9A441]" /> {t("adminReports.gemgami.hoursAvg", { n: num(g.avgTurnaroundHours) })}</div>
                </td>
                <td className="py-3 px-4">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-600">
                    <CheckCircle2 className="w-3 h-3" /> {t("adminReports.gemgami.percentApproved", { n: num(g.acceptanceRate) })}
                  </span>
                </td>
                <td className="py-3 px-4">
                  {g.activeQueue > 0 ? (
                    <span className="text-amber-600 font-semibold">{t("adminReports.gemgami.pendingCount", { n: num(g.activeQueue) })}</span>
                  ) : (
                    <span className="text-emerald-600">{t("adminReports.gemgami.zeroBacklog")}</span>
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
