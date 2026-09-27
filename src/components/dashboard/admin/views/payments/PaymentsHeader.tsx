"use client";

import React from "react";
import { CreditCard, RefreshCw, Download } from "lucide-react";
import { useAdminPaymentsStore } from "@/stores/admin/useAdminPaymentsStore";
import { useI18n } from "@/i18n";

interface PaymentsHeaderProps {
  onRefresh: () => void;
  isRefreshing?: boolean;
}

export function PaymentsHeader({ onRefresh, isRefreshing = false }: PaymentsHeaderProps) {
  const { payments } = useAdminPaymentsStore();
  const { t } = useI18n();

  const handleExportCSV = () => {
    const headers = ["ID,Student,Email,Course,Amount,Currency,Provider,Reference,Status,Date\n"];
    const rows = payments.map(
      (p) => `"${p.id}","${p.student}","${p.studentEmail}","${p.course}",${p.amount},"${p.currency}","${p.provider}","${p.providerReference}","${p.status}","${p.createdAt}"\n`
    );
    const blob = new Blob([...headers, ...rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `payments_ledger_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#E8E6DC] dark:border-[#2A2F22]">
      <div>
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-[#40572D]/15 text-[#40572D] dark:text-[#A3B88C]">
            <CreditCard className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#292907] dark:text-[#ECE9DD] font-manrope">
              {t("adminPayments.title")}
            </h1>
            <p className="text-xs text-[#7E8272] dark:text-[#A6A89B] mt-0.5">
              {t("adminPayments.subtitle")}
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 self-end sm:self-auto">
        <button
          onClick={onRefresh}
          disabled={isRefreshing}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E8E6DC] dark:border-[#2A2F22] text-xs font-medium text-[#292907] dark:text-[#ECE9DD] hover:bg-[#F0EEE6] dark:hover:bg-[#20271C] transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin text-[#D9A441]" : ""}`} />
          <span>{t("adminCommon.refresh")}</span>
        </button>

        <button
          onClick={handleExportCSV}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E8E6DC] dark:border-[#2A2F22] text-xs font-medium text-[#292907] dark:text-[#ECE9DD] hover:bg-[#F0EEE6] dark:hover:bg-[#20271C] transition-colors"
        >
          <Download className="w-3.5 h-3.5 text-[#556B3A]" />
          <span>{t("adminCommon.exportCsv")}</span>
        </button>
      </div>
    </div>
  );
}
