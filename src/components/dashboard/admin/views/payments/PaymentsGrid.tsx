"use client";

import React from "react";
import { Eye, CreditCard, Calendar, User } from "lucide-react";
import { PaymentRecord } from "@/types/admin/payments";
import { useI18n } from "@/i18n";
import { PAYMENT_PROVIDER_KEY, PAYMENT_STATUS_KEY } from "./paymentKeys";

interface PaymentsGridProps {
  payments: PaymentRecord[];
  onSelect: (p: PaymentRecord) => void;
}

export function PaymentsGrid({ payments, onSelect }: PaymentsGridProps) {
  const { t } = useI18n();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {payments.map((p) => (
        <div
          key={p.id}
          className="bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] p-4 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
        >
          <div>
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#D9A441]">
                  {t(PAYMENT_PROVIDER_KEY[p.provider])}
                </span>
                <h3 className="text-sm font-semibold text-[#292907] dark:text-[#ECE9DD] truncate max-w-50">{p.student}</h3>
              </div>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${p.status === "COMPLETED" ? "bg-emerald-500/10 text-emerald-600" : p.status === "FAILED" ? "bg-rose-500/10 text-rose-600" : "bg-amber-500/10 text-amber-600"}`}>
                {t(PAYMENT_STATUS_KEY[p.status])}
              </span>
            </div>

            <div className="space-y-1.5 text-xs text-[#7E8272] dark:text-[#A6A89B] border-t border-[#E8E6DC]/60 dark:border-[#2A2F22]/60 pt-3">
              <div className="flex items-center gap-2 truncate">
                <User className="w-3.5 h-3.5 text-[#556B3A] shrink-0" />
                <span className="truncate">{p.studentEmail}</span>
              </div>
              <div className="flex items-center gap-2 truncate">
                <CreditCard className="w-3.5 h-3.5 text-[#556B3A] shrink-0" />
                <span className="truncate">{p.course}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-[#556B3A] shrink-0" />
                <span>{new Date(p.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#E8E6DC]/60 dark:border-[#2A2F22]/60 flex items-center justify-between">
            <div className="text-sm font-bold text-[#292907] dark:text-[#ECE9DD]">
              {p.amount.toFixed(2)} {p.currency}
            </div>
            <button
              onClick={() => onSelect(p)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#30402C] text-white text-xs font-medium hover:bg-[#40572D] transition-colors"
            >
              <Eye className="w-3.5 h-3.5" />
              {t("adminPayments.audit")}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
