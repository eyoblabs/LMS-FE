"use client";

import React, { useState } from "react";
import { PaymentsTableRow } from "./PaymentsTableRow";
import { PaymentRecord } from "@/types/admin/payments";
import { ChevronLeft, ChevronRight, Inbox } from "lucide-react";
import { useI18n, formatNumber } from "@/i18n";

interface PaymentsTableProps {
  payments: PaymentRecord[];
  onSelect: (p: PaymentRecord) => void;
}

export function PaymentsTable({ payments, onSelect }: PaymentsTableProps) {
  const { t, language } = useI18n();
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;
  const totalPages = Math.ceil(payments.length / pageSize) || 1;
  const paginated = payments.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  if (payments.length === 0) {
    return (
      <div className="bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] p-12 text-center shadow-sm">
        <Inbox className="w-10 h-10 mx-auto text-[#7E8272]/50 mb-3" />
        <h3 className="text-sm font-semibold text-[#292907] dark:text-[#ECE9DD]">{t("adminPayments.emptyState")}</h3>
        <p className="text-xs text-[#7E8272] dark:text-[#A6A89B] mt-1">{t("adminPayments.emptyStateHint")}</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0]/80 dark:bg-[#171D12]/80 text-[11px] font-bold text-[#7E8272] dark:text-[#A6A89B] uppercase tracking-wider">
              <th className="py-3 px-4">{t("adminPayments.colPayer")}</th>
              <th className="py-3 px-4">{t("adminPayments.colCourseRef")}</th>
              <th className="py-3 px-4">{t("adminPayments.colGateway")}</th>
              <th className="py-3 px-4">{t("adminPayments.colAmount")}</th>
              <th className="py-3 px-4">{t("adminCommon.status")}</th>
              <th className="py-3 px-4 text-right">{t("adminPayments.colInspect")}</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map((p) => (
              <PaymentsTableRow key={p.id} payment={p} onSelect={onSelect} />
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between px-4 py-3 border-t border-[#E8E6DC] dark:border-[#2A2F22] text-xs text-[#7E8272] dark:text-[#A6A89B]">
        <span>
          {t("adminPayments.showingTransactions", {
            from: formatNumber((currentPage - 1) * pageSize + 1, language),
            to: formatNumber(Math.min(currentPage * pageSize, payments.length), language),
            total: formatNumber(payments.length, language),
          })}
        </span>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="p-1 rounded border border-[#E8E6DC] dark:border-[#2A2F22] disabled:opacity-40 hover:bg-[#F0EEE6] dark:hover:bg-[#20271C]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="px-2 font-medium text-[#292907] dark:text-[#ECE9DD]">
            {t("adminPayments.pageOf", {
              page: formatNumber(currentPage, language),
              total: formatNumber(totalPages, language),
            })}
          </span>
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="p-1 rounded border border-[#E8E6DC] dark:border-[#2A2F22] disabled:opacity-40 hover:bg-[#F0EEE6] dark:hover:bg-[#20271C]"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
