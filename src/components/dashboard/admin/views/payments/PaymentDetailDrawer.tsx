"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, CheckCircle2, RotateCcw, Copy } from "lucide-react";
import { PaymentRecord, PaymentStatus } from "@/types/admin/payments";
import { useI18n } from "@/i18n";
import { GATEWAY_ICON_PATHS, PAYMENT_PROVIDER_KEY } from "./paymentKeys";

interface PaymentDetailDrawerProps {
  payment: PaymentRecord | null;
  isOpen: boolean;
  onClose: () => void;
  onStatusChange: (id: string, status: PaymentStatus) => Promise<void>;
}

export function PaymentDetailDrawer({ payment, isOpen, onClose, onStatusChange }: PaymentDetailDrawerProps) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  if (!isOpen || !payment) return null;

  const handleCopyRef = () => {
    navigator.clipboard.writeText(payment.providerReference);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleUpdate = async (status: PaymentStatus) => {
    setIsUpdating(true);
    try {
      await onStatusChange(payment.id, status);
      onClose();
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Exact Frosted Glass Backdrop */}
      <div
        role="presentation"
        onClick={onClose}
        className="fixed inset-0 bg-black/20 backdrop-blur-md transition-opacity"
        style={{ backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)" }}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white dark:bg-[#1A2218] border-l border-[#E8E6DC] dark:border-[#2A2F22] shadow-2xl flex flex-col justify-between">
          <div className="p-6 overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-[#E8E6DC] dark:border-[#2A2F22]">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#D9A441]">{t("adminPayments.transactionAudit")}</span>
                <h2 className="text-lg font-bold text-[#292907] dark:text-[#ECE9DD] font-manrope">{payment.amount.toFixed(2)} {payment.currency}</h2>
              </div>
              <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 text-[#7E8272]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-xs">
              <div className="p-3.5 rounded-xl bg-[#F8F7F0] dark:bg-[#151B13] border border-[#E8E6DC] dark:border-[#2A2F22] space-y-2">
                <div className="flex justify-between items-center text-[#7E8272]">
                  <span>{t("adminPayments.payer")}</span> <span className="font-semibold text-[#292907] dark:text-[#ECE9DD]">{payment.student}</span>
                </div>
                <div className="flex justify-between items-center text-[#7E8272]">
                  <span>{t("adminCommon.email")}</span> <span className="font-medium text-[#292907] dark:text-[#ECE9DD]">{payment.studentEmail}</span>
                </div>
                <div className="flex justify-between items-center text-[#7E8272]">
                  <span>{t("adminPayments.courseItem")}</span> <span className="font-semibold text-[#292907] dark:text-[#ECE9DD]">{payment.course}</span>
                </div>
                <div className="flex justify-between items-center text-[#7E8272]">
                  <span>{t("adminPayments.gatewayProvider")}</span>
                  <span className="inline-flex items-center gap-1.5 font-bold uppercase text-[#D9A441]">
                    <Image
                      src={GATEWAY_ICON_PATHS[payment.provider] || "/icons/icon-wrapper.svg"}
                      alt={payment.provider}
                      width={16}
                      height={16}
                      className="w-4 h-4 object-contain"
                    />
                    {t(PAYMENT_PROVIDER_KEY[payment.provider])}
                  </span>
                </div>
                <div className="flex justify-between items-center text-[#7E8272]">
                  <span>{t("adminPayments.timestamp")}</span> <span>{new Date(payment.createdAt).toLocaleString()}</span>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-[#292907] dark:text-[#ECE9DD] uppercase text-[10px] tracking-wider mb-1.5">{t("adminPayments.telemetryTitle")}</h4>
                <div className="flex items-center justify-between p-2.5 rounded-lg border border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0] dark:bg-[#121610]">
                  <span className="font-mono text-xs text-[#292907] dark:text-[#ECE9DD] truncate max-w-64">{payment.providerReference}</span>
                  <button onClick={handleCopyRef} className="p-1 rounded text-[#7E8272] hover:text-[#292907]">
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </div>
                {copied && <span className="text-[10px] text-emerald-600 mt-1 block">{t("adminPayments.refCopied")}</span>}
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0]/50 dark:bg-[#141B12]/50 flex items-center justify-end gap-2">
            {payment.status !== "REFUNDED" && (
              <button onClick={() => handleUpdate("REFUNDED")} disabled={isUpdating} className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-purple-300 dark:border-purple-900/50 text-purple-600 text-xs font-semibold hover:bg-purple-50">
                <RotateCcw className="w-3.5 h-3.5" /> {t("adminStatus.refunded")}
              </button>
            )}
            {payment.status !== "COMPLETED" && (
              <button onClick={() => handleUpdate("COMPLETED")} disabled={isUpdating} className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#30402C] hover:bg-[#40572D] text-white text-xs font-bold shadow-sm">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#D9A441]" /> {t("adminPayments.markCleared")}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
