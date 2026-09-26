"use client";

import React, { useEffect, useState } from "react";
import { FileText, Download, CheckCircle, Search } from "lucide-react";
import { useAdminPaymentsStore } from "@/stores/admin/useAdminPaymentsStore";
import { PaymentsSubViewSkeleton } from "./PaymentsSubViewSkeleton";

export function InvoicesView() {
  const { invoices, fetchInvoices, isLoading } = useAdminPaymentsStore();
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchInvoices();
  }, [fetchInvoices]);

  if (isLoading && invoices.length === 0) {
    return <PaymentsSubViewSkeleton />;
  }

  const filtered = invoices.filter(
    (i) =>
      i.invoiceNumber.toLowerCase().includes(search.toLowerCase()) ||
      i.customerName.toLowerCase().includes(search.toLowerCase()) ||
      i.customerEmail.toLowerCase().includes(search.toLowerCase())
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
            placeholder="Search invoice number, customer, or email..."
            className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-[#F8F7F0] dark:bg-[#121610] border border-[#E8E6DC] dark:border-[#2A2F22] text-xs text-[#292907] dark:text-[#ECE9DD]"
          />
        </div>
        <div className="text-xs text-[#7E8272] dark:text-[#A6A89B] font-medium">
          Showing {filtered.length} Billing Invoices
        </div>
      </div>

      <div className="bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0]/80 dark:bg-[#171D12]/80 text-[11px] font-bold text-[#7E8272] dark:text-[#A6A89B] uppercase">
              <th className="py-3 px-4">Invoice #</th>
              <th className="py-3 px-4">Customer</th>
              <th className="py-3 px-4">Item / Course</th>
              <th className="py-3 px-4">Total Amount</th>
              <th className="py-3 px-4">Date Issued</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">PDF</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E8E6DC]/60 dark:divide-[#2A2F22]/60 text-xs">
            {filtered.map((inv) => (
              <tr key={inv.id} className="hover:bg-[#F8F7F0]/50 dark:hover:bg-[#141B12]/50">
                <td className="py-3 px-4 font-mono font-bold text-[#292907] dark:text-[#ECE9DD]">{inv.invoiceNumber}</td>
                <td className="py-3 px-4">
                  <div className="font-semibold text-[#292907] dark:text-[#ECE9DD]">{inv.customerName}</div>
                  <div className="text-[11px] text-[#7E8272]">{inv.customerEmail}</div>
                </td>
                <td className="py-3 px-4 text-[#292907] dark:text-[#ECE9DD]">{inv.courseTitle}</td>
                <td className="py-3 px-4 font-bold text-[#292907] dark:text-[#ECE9DD]">{inv.amount.toFixed(2)} {inv.currency}</td>
                <td className="py-3 px-4 text-[#7E8272]">{new Date(inv.issuedAt).toLocaleDateString()}</td>
                <td className="py-3 px-4">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-600">
                    <CheckCircle className="w-3 h-3" /> {inv.status}
                  </span>
                </td>
                <td className="py-3 px-4 text-right">
                  <button className="p-1.5 rounded-lg border border-[#E8E6DC] dark:border-[#2A2F22] hover:bg-[#F0EEE6] text-[#292907] dark:text-[#ECE9DD]" title="Download Receipt">
                    <Download className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
