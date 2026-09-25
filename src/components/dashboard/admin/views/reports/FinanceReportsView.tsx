"use client";

import React from "react";
import { useAdminReportsStore } from "@/stores/admin/useAdminReportsStore";
import { DollarSign, ArrowUpRight, TrendingUp } from "lucide-react";

export function FinanceReportsView() {
  const { finance } = useAdminReportsStore();

  return (
    <div className="bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] overflow-hidden shadow-sm">
      <div className="p-4 border-b border-[#E8E6DC] dark:border-[#2A2F22] flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-[#292907] dark:text-[#ECE9DD]">Quarterly Revenue, Payouts & Gateway Ledger</h3>
          <p className="text-xs text-[#7E8272]">Audit historical transaction volumes, gateway processor fees, and net retained platform reserves.</p>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600">
          Audited Quarterly
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0]/80 dark:bg-[#171D12]/80 text-[11px] font-bold text-[#7E8272] dark:text-[#A6A89B] uppercase">
              <th className="py-3 px-4">Period</th>
              <th className="py-3 px-4">Gross Revenue</th>
              <th className="py-3 px-4">Gateway Fees (3.5%)</th>
              <th className="py-3 px-4">Instructor Payouts</th>
              <th className="py-3 px-4">Refunds Issued</th>
              <th className="py-3 px-4">Net Platform Reserves</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E8E6DC]/60 dark:divide-[#2A2F22]/60">
            {finance.map((f) => (
              <tr key={f.period} className="hover:bg-[#F8F7F0]/50 dark:hover:bg-[#141B12]/50">
                <td className="py-3 px-4 font-bold text-[#292907] dark:text-[#ECE9DD]">{f.period}</td>
                <td className="py-3 px-4 font-semibold text-emerald-600">{f.grossRevenue.toLocaleString()} ETB</td>
                <td className="py-3 px-4 text-[#7E8272]">-{f.gatewayFees.toFixed(2)} ETB</td>
                <td className="py-3 px-4 text-[#7E8272]">-{f.netPayouts.toLocaleString()} ETB</td>
                <td className="py-3 px-4 text-purple-600">-{f.refundsIssued.toLocaleString()} ETB</td>
                <td className="py-3 px-4 font-bold text-[#30402C] dark:text-[#A3B88C]">
                  +{f.retainedEarnings.toFixed(2)} ETB
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
