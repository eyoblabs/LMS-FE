"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import { ModalPortal } from "@/components/ui/modal";
import { useI18n } from "@/i18n";

interface RevokeCertificateModalProps {
  cert: { id: string; name: string };
  onClose: () => void;
  onConfirm: (reason: string) => Promise<void>;
}

export function RevokeCertificateModal({
  cert,
  onClose,
  onConfirm,
}: RevokeCertificateModalProps) {
  const [reason, setReason] = useState("");
  const { t } = useI18n();

  const handleRevoke = async () => {
    await onConfirm(reason);
  };

  return (
    <ModalPortal onClose={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <span className="text-[10px] font-bold tracking-wider text-[#A33A2C] uppercase block">
              {t("certificates.revokeEyebrow")}
            </span>
            <h2 className="text-lg font-bold font-bricolage text-[#292907]">
              {t("certificates.revokeTitle", { name: cert.name })}
            </h2>
          </div>
          <button
            type="button"
            className="text-gray-400 hover:text-gray-600 cursor-pointer"
            onClick={onClose}
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="space-y-4">
          <p className="text-xs text-[#77796E]">
            {t("certificates.revokeBody")}
          </p>
          <div>
            <label className="block text-xs font-bold text-[#38452E] mb-1.5">
              {t("certificates.reasonLabel")}
            </label>
            <textarea
              rows={2}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder={t("certificates.revokeReasonPlaceholder")}
              className="w-full px-3 py-2.5 border border-[#E8E6DC] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5F8744] resize-none"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              className="px-4 py-2 border border-[#D8D8CC] rounded-lg text-xs font-bold text-[#38452E] hover:bg-gray-50 transition-colors cursor-pointer"
              onClick={onClose}
            >
              {t("certificates.keepCertificate")}
            </button>
            <button
              type="button"
              className="px-4 py-2 bg-[#A33A2C] text-white rounded-lg text-xs font-bold hover:bg-[#B3442F] transition-colors cursor-pointer"
              onClick={handleRevoke}
            >
              {t("certificates.revokeButton")}
            </button>
          </div>
        </div>
      </div>
    </ModalPortal>
  );
}
