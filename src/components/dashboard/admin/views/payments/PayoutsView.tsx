"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Search, Building2 } from "lucide-react";
import { useAdminPaymentsStore } from "@/stores/admin/useAdminPaymentsStore";
import { PaymentsSubViewSkeleton } from "./PaymentsSubViewSkeleton";
import { useI18n, formatNumber } from "@/i18n";
import { PAYOUT_ROLE_KEY, PAYOUT_STATUS_KEY } from "./paymentKeys";

export function PayoutsView() {
  const { payouts, fetchPayouts, isLoading } = useAdminPaymentsStore();
  const [search, setSearch] = useState("");
  const { t, language } = useI18n();

  useEffect(() => {
    fetchPayouts();
  }, [fetchPayouts]);

  if (isLoading && payouts.length === 0) {
    return <PaymentsSubViewSkeleton />;
  }

  const filtered = payouts.filter(
    (p) =>
      p.recipientName.toLowerCase().includes(search.toLowerCase()) ||
      p.recipientEmail.toLowerCase().includes(search.toLowerCase()) ||
      p.bankName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3 bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] shadow-sm">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#7E8272] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("adminPayments.payoutSearchPlaceholder")}
            className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-[#F8F7F0] dark:bg-[#121610] border border-[#E8E6DC] dark:border-[#2A2F22] text-xs text-[#292907] dark:text-[#ECE9DD]"
          />
        </div>
        <div className="text-xs text-[#7E8272] dark:text-[#A6A89B] font-medium">
          {t("adminPayments.showingPayouts", { n: formatNumber(filtered.length, language) })}
        </div>
      </div>

      <div className="bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0]/80 dark:bg-[#171D12]/80 text-[11px] font-bold text-[#7E8272] dark:text-[#A6A89B] uppercase">
              <th className="py-3 px-4">{t("adminPayments.colRecipient")}</th>
              <th className="py-3 px-4">{t("adminPayments.colRole")}</th>
              <th className="py-3 px-4">{t("adminPayments.colBankAccount")}</th>
              <th className="py-3 px-4">{t("adminPayments.colDisbursedAmount")}</th>
              <th className="py-3 px-4">{t("adminPayments.colProcessedDate")}</th>
              <th className="py-3 px-4">{t("adminCommon.status")}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E8E6DC]/60 dark:divide-[#2A2F22]/60 text-xs">
            {filtered.map((p) => (
              <tr key={p.id} className="hover:bg-[#F8F7F0]/50 dark:hover:bg-[#141B12]/50">
                <td className="py-3 px-4 font-semibold text-[#292907] dark:text-[#ECE9DD]">
                  <div>{p.recipientName}</div>
                  <div className="text-[11px] font-normal text-[#7E8272]">{p.recipientEmail}</div>
                </td>
                <td className="py-3 px-4">
                  <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-[#D9A441]/10 text-[#D9A441]">{t(PAYOUT_ROLE_KEY[p.role])}</span>
                </td>
                <td className="py-3 px-4 text-[#292907] dark:text-[#ECE9DD]">
                  <div className="flex items-center gap-1.5"><Building2 className="w-3.5 h-3.5 text-[#556B3A]" /> {p.bankName}</div>
                  <div className="text-[11px] font-mono text-[#7E8272]">{p.accountNumber}</div>
                </td>
                <td className="py-3 px-4 font-bold text-[#292907] dark:text-[#ECE9DD]">
                  {p.amount.toFixed(2)} {p.currency}
                </td>
                <td className="py-3 px-4 text-[#7E8272]">{new Date(p.processedAt).toLocaleDateString()}</td>
                <td className="py-3 px-4">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-600">
                    <CheckCircle2 className="w-3 h-3" /> {t(PAYOUT_STATUS_KEY[p.status])}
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
