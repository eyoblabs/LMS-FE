"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertTriangle, X } from "lucide-react";
import { useGemgamiReviewStore } from "@/stores/gemgami/useGemgamiReviewStore";
import { useI18n } from "@/i18n";
import { cn } from "@/lib/utils";

interface ReviewDecisionModalProps {
  mode: "approve" | "reject";
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function ReviewDecisionModal({
  mode,
  isOpen,
  onClose,
  onSuccess,
}: ReviewDecisionModalProps) {
  const { t } = useI18n();
  const { item, submitReview, isSubmitting } = useGemgamiReviewStore();
  const [notes, setNotes] = useState("");

  if (!isOpen || !item) return null;

  const isApprove = mode === "approve";

  const handleSubmit = async () => {
    if (!isApprove && !notes.trim()) return;
    const ok = await submitReview(
      item.id,
      isApprove ? "approved" : "rejected",
      notes.trim()
    );
    if (ok) {
      onSuccess();
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-xl p-6 space-y-4 animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div
              className={cn(
                "w-8 h-8 rounded-xl flex items-center justify-center",
                isApprove
                  ? "bg-[#EBF5E9] text-[#2F6B27]"
                  : "bg-[#FDF2F0] text-[#C84B31]"
              )}
            >
              {isApprove ? (
                <CheckCircle2 className="w-5 h-5" />
              ) : (
                <AlertTriangle className="w-5 h-5" />
              )}
            </div>
            <h3 className="text-base font-bold font-bricolage text-[#292907] dark:text-[#ECE9DD]">
              {isApprove
                ? t("gemgamiReview.modalApproveTitle")
                : t("gemgamiReview.modalRejectTitle")}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-[#77796E] hover:bg-[#F2EFE8] dark:hover:bg-[#252E20] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Notice text */}
        <p className="text-xs text-[#55574F] dark:text-[#B7BAAA] leading-relaxed">
          {isApprove
            ? t("gemgamiReview.modalApproveNotice")
            : t("gemgamiReview.modalRejectNotice")}
        </p>

        {/* Notes input */}
        <div className="space-y-1.5">
          <label className="block text-[11px] font-bold text-[#292907] dark:text-[#ECE9DD] uppercase tracking-wider">
            {isApprove ? "Approval Notes (Optional)" : "Theological Guidance & Corrections *"}
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={4}
            placeholder={t("gemgamiReview.notesPlaceholder")}
            className="w-full p-3 rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] bg-white dark:bg-[#121A11] text-xs text-[#292907] dark:text-[#ECE9DD] placeholder-[#77796E] focus:outline-none focus:ring-1 focus:ring-[#30402C] dark:focus:ring-[#D9A441]"
          />
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl text-xs font-semibold border border-[#E8E6DC] dark:border-[#2A2F22] text-[#292907] dark:text-[#ECE9DD] hover:bg-[#FAF9F3] dark:hover:bg-[#20271B] transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={isSubmitting || (!isApprove && !notes.trim())}
            onClick={handleSubmit}
            className={cn(
              "flex-1 py-2.5 rounded-xl text-xs font-bold transition-all disabled:opacity-50 text-white shadow-2xs cursor-pointer",
              isApprove
                ? "bg-[#30402C] hover:bg-[#253222]"
                : "bg-[#C84B31] hover:bg-[#A93820]"
            )}
          >
            {isSubmitting
              ? "Submitting..."
              : isApprove
              ? t("gemgamiReview.btnApprove")
              : t("gemgamiReview.btnReject")}
          </button>
        </div>
      </div>
    </div>
  );
}
