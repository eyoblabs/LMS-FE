"use client";

import React, { useState } from "react";
import { useGemgamiLiveClassesStore } from "@/stores/gemgami/useGemgamiLiveClassesStore";
import { useI18n } from "@/i18n";
import { CheckCircle2, AlertTriangle, Loader2 } from "lucide-react";
import { toast } from "sonner";

export function LiveClassDecisionModal() {
  const { t } = useI18n();
  const activeModal = useGemgamiLiveClassesStore((s) => s.activeDecisionModal);
  const closeModal = useGemgamiLiveClassesStore((s) => s.closeDecisionModal);
  const submitDecision = useGemgamiLiveClassesStore((s) => s.submitDecision);
  const isSubmitting = useGemgamiLiveClassesStore((s) => s.isSubmitting);

  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  if (!activeModal) return null;
  const { item, mode } = activeModal;
  const isApprove = mode === "approve";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isApprove && !notes.trim()) {
      setError(t("gemgamiLiveClasses.decisionNotesPlaceholder"));
      return;
    }
    setError("");

    const success = await submitDecision(item.id, mode, notes.trim());
    if (success) {
      toast.success(
        isApprove
          ? t("gemgamiLiveClasses.successApproved")
          : t("gemgamiLiveClasses.successRejected")
      );
      setNotes("");
    } else {
      toast.error(t("gemgamiLiveClasses.actionError"));
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] rounded-2xl shadow-xl overflow-hidden p-6 space-y-4">
        <div className="flex items-start gap-3">
          <div
            className={`p-2.5 rounded-xl border ${
              isApprove
                ? "bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/40 text-emerald-600"
                : "bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800/40 text-amber-600"
            }`}
          >
            {isApprove ? <CheckCircle2 className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
          </div>
          <div className="flex-1">
            <h3 className="text-base font-bold text-[#292907] dark:text-[#ECE9DD]">
              {t("gemgamiLiveClasses.decisionModalTitle")}
            </h3>
            <p className="text-xs text-[#77796E] dark:text-[#A8AB9D] line-clamp-1 mt-0.5 font-medium">
              &ldquo;{item.title}&rdquo; · {item.instructorName}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#292907] dark:text-[#ECE9DD]">
              {t("gemgamiLiveClasses.decisionNotesLabel")}
            </label>
            <textarea
              value={notes}
              onChange={(e) => {
                setNotes(e.target.value);
                if (error) setError("");
              }}
              placeholder={t("gemgamiLiveClasses.decisionNotesPlaceholder")}
              rows={3}
              className="w-full text-xs p-3 rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] bg-[#FAF9F5] dark:bg-[#141810] text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-2 focus:ring-[#30402C] resize-none"
            />
            {error && <p className="text-[11px] text-red-500 font-medium">{error}</p>}
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#E8E6DC] dark:border-[#2A2F22]">
            <button
              type="button"
              onClick={closeModal}
              disabled={isSubmitting}
              className="px-4 py-2 text-xs font-semibold rounded-xl text-[#77796E] dark:text-[#A8AB9D] hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              {t("gemgamiLiveClasses.closeBtn")}
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className={`px-4 py-2 text-xs font-bold rounded-xl text-white flex items-center gap-1.5 transition-colors shadow-xs ${
                isApprove
                  ? "bg-[#30402C] hover:bg-[#40572D]"
                  : "bg-amber-600 hover:bg-amber-700"
              }`}
            >
              {isSubmitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              {isApprove
                ? t("gemgamiLiveClasses.decisionApproveBtn")
                : t("gemgamiLiveClasses.decisionRejectBtn")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
