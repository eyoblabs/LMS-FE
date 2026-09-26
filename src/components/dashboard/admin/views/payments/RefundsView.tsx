"use client";

import React, { useEffect, useState } from "react";
import { RotateCcw, CheckCircle2, Clock, XCircle, Search } from "lucide-react";
import { useAdminPaymentsStore } from "@/stores/admin/useAdminPaymentsStore";
import { PaymentsSubViewSkeleton } from "./PaymentsSubViewSkeleton";

export function RefundsView() {
  const { refunds, fetchRefunds, isLoading } = useAdminPaymentsStore();
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchRefunds();
  }, [fetchRefunds]);

  if (isLoading && refunds.length === 0) {
    return <PaymentsSubViewSkeleton />;
  }

  const filtered = refunds.filter(
    (r) =>
      r.customerName.toLowerCase().includes(search.toLowerCase()) ||
      r.paymentId.toLowerCase().includes(search.toLowerCase()) ||
      r.reason.toLowerCase().includes(search.toLowerCase())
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
            placeholder="Search refund claim, customer, or justification..."
            className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-[#F8F7F0] dark:bg-[#121610] border border-[#E8E6DC] dark:border-[#2A2F22] text-xs text-[#292907] dark:text-[#ECE9DD]"
          />
        </div>
        <div className="text-xs text-[#7E8272] dark:text-[#A6A89B] font-medium">
          Showing {filtered.length} Reversal Requests
        </div>
      </div>

      <div className="bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0]/80 dark:bg-[#171D12]/80 text-[11px] font-bold text-[#7E8272] dark:text-[#A6A89B] uppercase">
              <th className="py-3 px-4">Claim ID & Payer</th>
              <th className="py-3 px-4">Payment Reference</th>
              <th className="py-3 px-4">Claimed Reason</th>
              <th className="py-3 px-4">Refund Amount</th>
              <th className="py-3 px-4">Requested At</th>
              <th className="py-3 px-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E8E6DC]/60 dark:divide-[#2A2F22]/60 text-xs">
            {filtered.map((r) => (
              <tr key={r.id} className="hover:bg-[#F8F7F0]/50 dark:hover:bg-[#141B12]/50">
                <td className="py-3 px-4 font-semibold text-[#292907] dark:text-[#ECE9DD]">
                  <div>{r.customerName}</div>
                  <div className="text-[11px] font-mono text-[#7E8272]">{r.id}</div>
                </td>
                <td className="py-3 px-4 font-mono text-[#7E8272] text-[11px] truncate max-w-40">{r.paymentId}</td>
                <td className="py-3 px-4 text-[#292907] dark:text-[#ECE9DD]">{r.reason}</td>
                <td className="py-3 px-4 font-bold text-[#292907] dark:text-[#ECE9DD]">{r.amount.toFixed(2)} {r.currency}</td>
                <td className="py-3 px-4 text-[#7E8272]">{new Date(r.requestedAt).toLocaleDateString()}</td>
                <td className="py-3 px-4">
                  {r.status === "APPROVED" ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-purple-500/10 text-purple-600">
                      <CheckCircle2 className="w-3 h-3" /> Reversal Cleared
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/10 text-amber-600">
                      <Clock className="w-3 h-3" /> Under Audit
                    </span>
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
