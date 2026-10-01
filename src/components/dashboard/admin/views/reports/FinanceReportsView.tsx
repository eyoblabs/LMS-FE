"use client";

import React from "react";
import { useAdminReportsStore } from "@/stores/admin/useAdminReportsStore";
import { DollarSign, ArrowUpRight, TrendingUp } from "lucide-react";
import { useI18n, formatNumber } from "@/i18n";

export function FinanceReportsView() {
  const { finance } = useAdminReportsStore();
  const { t, language } = useI18n();
  const num = (value: number) => formatNumber(value, language);
  // Preserve the original fixed-2dp presentation while localizing the digits.
  const amount = (value: number) =>
    formatNumber(value, language, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div className="bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] overflow-hidden shadow-sm">
      <div className="p-4 border-b border-[#E8E6DC] dark:border-[#2A2F22] flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-[#292907] dark:text-[#ECE9DD]">{t("adminReports.finance.title")}</h3>
          <p className="text-xs text-[#7E8272]">{t("adminReports.finance.subtitle")}</p>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600">
          {t("adminReports.finance.auditedQuarterly")}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0]/80 dark:bg-[#171D12]/80 text-[11px] font-bold text-[#7E8272] dark:text-[#A6A89B] uppercase">
              <th className="py-3 px-4">{t("adminReports.finance.period")}</th>
              <th className="py-3 px-4">{t("adminReports.finance.grossRevenue")}</th>
              <th className="py-3 px-4">{t("adminReports.finance.gatewayFees")}</th>
              <th className="py-3 px-4">{t("adminReports.finance.instructorPayouts")}</th>
              <th className="py-3 px-4">{t("adminReports.finance.refundsIssued")}</th>
              <th className="py-3 px-4">{t("adminReports.finance.netPlatformReserves")}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E8E6DC]/60 dark:divide-[#2A2F22]/60">
            {finance.map((f) => (
              <tr key={f.period} className="hover:bg-[#F8F7F0]/50 dark:hover:bg-[#141B12]/50">
                <td className="py-3 px-4 font-bold text-[#292907] dark:text-[#ECE9DD]">{f.period}</td>
                <td className="py-3 px-4 font-semibold text-emerald-600">{t("adminReports.stats.etbAmount", { n: num(f.grossRevenue) })}</td>
                <td className="py-3 px-4 text-[#7E8272]">{t("adminReports.finance.minusEtb", { n: amount(f.gatewayFees) })}</td>
                <td className="py-3 px-4 text-[#7E8272]">{t("adminReports.finance.minusEtb", { n: num(f.netPayouts) })}</td>
                <td className="py-3 px-4 text-purple-600">{t("adminReports.finance.minusEtb", { n: num(f.refundsIssued) })}</td>
                <td className="py-3 px-4 font-bold text-[#30402C] dark:text-[#A3B88C]">
                  {t("adminReports.finance.plusEtb", { n: amount(f.retainedEarnings) })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
