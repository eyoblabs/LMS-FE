"use client";

import React from "react";
import Image from "next/image";
import { Eye, CheckCircle2, Clock, AlertTriangle, RotateCcw } from "lucide-react";
import { PaymentRecord, PaymentStatus } from "@/types/admin/payments";
import { useI18n } from "@/i18n";
import { GATEWAY_ICON_PATHS, PAYMENT_PROVIDER_KEY, PAYMENT_STATUS_KEY } from "./paymentKeys";

interface PaymentsTableRowProps {
  payment: PaymentRecord;
  onSelect: (p: PaymentRecord) => void;
}

export function PaymentsTableRow({ payment, onSelect }: PaymentsTableRowProps) {
  const { t } = useI18n();

  const getStatusBadge = (status: PaymentStatus) => {
    switch (status) {
      case "COMPLETED":
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"><CheckCircle2 className="w-3 h-3" /> {t(PAYMENT_STATUS_KEY.COMPLETED)}</span>;
      case "PENDING":
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400"><Clock className="w-3 h-3" /> {t(PAYMENT_STATUS_KEY.PENDING)}</span>;
      case "FAILED":
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-rose-500/10 text-rose-600 dark:text-rose-400"><AlertTriangle className="w-3 h-3" /> {t(PAYMENT_STATUS_KEY.FAILED)}</span>;
      case "REFUNDED":
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-purple-500/10 text-purple-600 dark:text-purple-400"><RotateCcw className="w-3 h-3" /> {t(PAYMENT_STATUS_KEY.REFUNDED)}</span>;
    }
  };

  const getProviderTag = (provider: PaymentRecord["provider"]) => {
    const className =
      provider === "chapa"
        ? "bg-emerald-600/10 text-emerald-700 dark:text-emerald-300"
        : provider === "telebirr"
          ? "bg-blue-600/10 text-blue-700 dark:text-blue-300"
          : "bg-purple-600/10 text-purple-700 dark:text-purple-300";
    return (
      <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${className}`}>
        <span className="w-4 h-4 rounded bg-white dark:bg-white/90 p-0.5 flex items-center justify-center shrink-0 shadow-2xs">
          <Image
            src={GATEWAY_ICON_PATHS[provider] || "/icons/icon-wrapper.svg"}
            alt={provider}
            width={14}
            height={14}
            className="w-full h-full object-contain"
          />
        </span>
        {t(PAYMENT_PROVIDER_KEY[provider])}
      </span>
    );
  };

  return (
    <tr className="hover:bg-[#F8F7F0]/60 dark:hover:bg-[#151912]/60 transition-colors border-b border-[#E8E6DC]/60 dark:border-[#2A2F22]/60 last:border-0">
      <td className="py-3 px-4">
        <div>
          <div className="text-xs font-semibold text-[#292907] dark:text-[#ECE9DD]">{payment.student}</div>
          <div className="text-[11px] text-[#7E8272] dark:text-[#A6A89B]">{payment.studentEmail}</div>
        </div>
      </td>

      <td className="py-3 px-4">
        <div className="text-xs font-medium text-[#292907] dark:text-[#ECE9DD]">{payment.course}</div>
        <div className="text-[10px] text-[#7E8272] dark:text-[#A6A89B] font-mono truncate max-w-40">{payment.providerReference}</div>
      </td>

      <td className="py-3 px-4">
        {getProviderTag(payment.provider)}
      </td>

      <td className="py-3 px-4">
        <div className="text-xs font-bold text-[#292907] dark:text-[#ECE9DD]">
          {payment.amount.toFixed(2)} {payment.currency}
        </div>
      </td>

      <td className="py-3 px-4">
        {getStatusBadge(payment.status)}
      </td>

      <td className="py-3 px-4 text-right">
        <button
          onClick={() => onSelect(payment)}
          className="p-1.5 rounded-lg border border-[#E8E6DC] dark:border-[#94d729] hover:bg-[#F0EEE6] dark:hover:bg-[#20271C] text-[#292907] dark:text-[#ECE9DD] transition-colors"
          title={t("adminPayments.auditTransaction")}
        >
          <Eye className="w-3.5 h-3.5" />
        </button>
      </td>
    </tr>
  );
}
