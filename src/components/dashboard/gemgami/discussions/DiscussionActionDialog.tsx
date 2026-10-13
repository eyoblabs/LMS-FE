"use client";

import React, { useState } from "react";
import { useGemgamiDiscussionsStore } from "@/stores/gemgami/useGemgamiDiscussionsStore";
import { useI18n } from "@/i18n";
import { AlertTriangle, Lock, ShieldCheck, Trash2, CheckCircle, Loader2 } from "lucide-react";
import { toast } from "sonner";

export function DiscussionActionDialog() {
  const { t } = useI18n();
  const activeDialog = useGemgamiDiscussionsStore((s) => s.activeDialog);
  const closeActionDialog = useGemgamiDiscussionsStore((s) => s.closeActionDialog);
  const executeAction = useGemgamiDiscussionsStore((s) => s.executeAction);
  const isSubmitting = useGemgamiDiscussionsStore((s) => s.isSubmittingAction);

  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  if (!activeDialog) return null;
  const { item, action } = activeDialog;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (action !== "dismiss" && action !== "pin" && action !== "unpin" && !notes.trim()) {
      setError(t("gemgamiDiscussions.actionNotesRequired"));
      return;
    }
    setError("");

    const success = await executeAction(item.id, action, notes.trim());
    if (success) {
      toast.success(t("gemgamiDiscussions.actionSuccess"));
      setNotes("");
    } else {
      toast.error(t("gemgamiDiscussions.actionError"));
    }
  };

  const getActionIcon = () => {
    switch (action) {
      case "lock": return <Lock className="w-5 h-5 text-amber-600 dark:text-amber-400" />;
      case "delete": return <Trash2 className="w-5 h-5 text-red-600 dark:text-red-400" />;
      case "dismiss": return <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case "resolve": return <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      default: return <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] rounded-2xl shadow-xl overflow-hidden p-6 space-y-4">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#202B1E] border border-[#E8E6DC] dark:border-[#2A2F22]">
            {getActionIcon()}
          </div>
          <div className="flex-1">
            <h3 className="text-base font-bold text-[#292907] dark:text-[#ECE9DD]">
              {t("gemgamiDiscussions.actionDialogTitle")}
            </h3>
            <p className="text-xs text-[#77796E] dark:text-[#A8AB9D] line-clamp-1 mt-0.5 font-medium">
              &ldquo;{item.title}&rdquo;
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#292907] dark:text-[#ECE9DD]">
              {t("gemgamiDiscussions.actionNotesLabel")}
            </label>
            <textarea
              value={notes}
              onChange={(e) => {
                setNotes(e.target.value);
                if (error) setError("");
              }}
              placeholder={t("gemgamiDiscussions.actionNotesPlaceholder")}
              rows={3}
              className="w-full text-xs p-3 rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] bg-[#FAF9F5] dark:bg-[#141810] text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-2 focus:ring-[#30402C] resize-none"
            />
            {error && <p className="text-[11px] text-red-500 font-medium">{error}</p>}
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#E8E6DC] dark:border-[#2A2F22]">
            <button
              type="button"
              onClick={closeActionDialog}
              disabled={isSubmitting}
              className="px-4 py-2 text-xs font-semibold rounded-xl text-[#77796E] dark:text-[#A8AB9D] hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              {t("gemgamiDiscussions.actionDialogCancel")}
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 text-xs font-bold rounded-xl bg-[#30402C] hover:bg-[#40572D] text-white flex items-center gap-1.5 transition-colors shadow-xs"
            >
              {isSubmitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              {t("gemgamiDiscussions.actionDialogConfirm")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
