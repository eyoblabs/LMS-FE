"use client";

import React, { useState } from "react";
import { X, AlertTriangle, Loader2 } from "lucide-react";
import { TeacherApplicant } from "@/types/gemgami/teachers";
import { useI18n } from "@/i18n";

interface TeacherRejectModalProps {
  applicant: TeacherApplicant | null;
  isOpen: boolean;
  isSubmitting: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => Promise<void>;
}

export function TeacherRejectModal({
  applicant,
  isOpen,
  isSubmitting,
  onClose,
  onConfirm,
}: TeacherRejectModalProps) {
  const { t } = useI18n();
  const [reason, setReason] = useState("");

  if (!isOpen || !applicant) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason.trim()) return;
    await onConfirm(reason);
    setReason("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div className="bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] rounded-2xl w-full max-w-md p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400">
            <AlertTriangle className="w-5 h-5" />
            <h3 className="font-bold text-sm">{t("gemgamiTeachers.rejectModalTitle")}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#77796E] hover:bg-[#FAF9F5] dark:hover:bg-[#202B1E]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-[#77796E] dark:text-[#A8AB9D]">
          {t("gemgamiTeachers.rejectModalNotice")}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <textarea
            required
            rows={3}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder={t("gemgamiTeachers.rejectReasonPlaceholder")}
            className="w-full text-xs p-3 rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] bg-[#FAF9F5] dark:bg-[#202B1E] text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-2 focus:ring-rose-500/20"
          />

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-3.5 py-1.5 text-xs font-semibold rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] text-[#77796E] hover:bg-[#FAF9F5] dark:hover:bg-[#202B1E]"
            >
              {t("gemgamiTeachers.cancel")}
            </button>
            <button
              type="submit"
              disabled={isSubmitting || !reason.trim()}
              className="px-4 py-1.5 text-xs font-bold rounded-xl bg-rose-600 hover:bg-rose-700 text-white flex items-center gap-1.5 disabled:opacity-50"
            >
              {isSubmitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              {t("gemgamiTeachers.confirmReject")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
