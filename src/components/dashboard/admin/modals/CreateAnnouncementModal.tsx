"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import { toast } from "sonner";
import { ModalPortal } from "@/components/ui/modal";
import { useI18n } from "@/i18n";

interface CreateAnnouncementModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export function CreateAnnouncementModal({
  open,
  onClose,
  onSuccess,
}: CreateAnnouncementModalProps) {
  const { t } = useI18n();
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!open) return null;

  const handleClose = () => {
    setTitle("");
    setNotes("");
    setIsSubmitting(false);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error(t("adminModals.announcementTitleRequired"));
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setTitle("");
      setNotes("");
      toast.success(t("adminModals.announcementSuccess"));
      onSuccess?.();
      onClose();
    }, 600);
  };

  return (
    <ModalPortal onClose={handleClose} className="bg-black/50 backdrop-blur-md">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="announcement-title"
        className="w-full max-w-lg bg-white dark:bg-[#1A2216] border border-[#E8E6DC] dark:border-[#2E3B27] rounded-3xl p-6 sm:p-8 shadow-2xl font-manrope animate-scaleUp relative"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          className="absolute right-5 top-5 p-1 rounded-lg text-gray-400 hover:text-gray-700 dark:hover:text-white transition-colors cursor-pointer"
          aria-label={t("adminModals.closeDialog")}
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <span className="text-[11px] font-bold text-[#7A8272] dark:text-[#A8AB9D] tracking-wider uppercase block font-manrope">
          {t("adminModals.superAdminAction")}
        </span>
        <h2
          id="announcement-title"
          className="text-xl sm:text-2xl font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD] mt-1"
        >
          {t("adminDashboard.newAnnouncement")}
        </h2>
        <p className="text-xs text-[#7A8272] dark:text-[#A8AB9D] mt-4 leading-relaxed font-manrope">
          {t("adminModals.auditNotice")}
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="announcement-name"
              className="block text-xs font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1.5"
            >
              {t("adminModals.nameOrTitle")}
            </label>
            <input
              id="announcement-name"
              type="text"
              autoFocus
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={t("adminModals.enterValue")}
              className="w-full px-3.5 py-2.5 bg-white dark:bg-[#20291B] border-2 border-[#556B3A] dark:border-[#7A9A54] rounded-xl text-xs text-[#1E281C] dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#556B3A]/30 transition-all"
            />
          </div>

          <div>
            <label
              htmlFor="announcement-notes"
              className="block text-xs font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1.5"
            >
              {t("adminCommon.notes")}
            </label>
            <textarea
              id="announcement-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t("adminModals.optionalContext")}
              rows={3}
              className="w-full p-3.5 bg-white dark:bg-[#20291B] border border-[#E0DED4] dark:border-[#2E3B27] rounded-xl text-xs text-[#1E281C] dark:text-white placeholder-gray-400 focus:outline-none focus:border-[#556B3A] resize-none transition-all"
            />
          </div>

          {/* Actions */}
          <div className="mt-6 flex items-center justify-end gap-3 pt-3">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2.5 text-xs font-bold text-[#55604E] dark:text-[#A8AB9D] hover:text-black dark:hover:text-white transition-colors cursor-pointer"
            >
              {t("adminCommon.cancel")}
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2.5 bg-[#283C25] hover:bg-[#1E2F1C] dark:bg-[#3D5237] dark:hover:bg-[#4E6847] text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? t("adminModals.broadcasting") : t("adminModals.confirmAction")}
            </button>
          </div>
        </form>
      </div>
    </ModalPortal>
  );
}
