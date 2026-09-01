"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import { ModalPortal } from "@/components/ui/modal";
import { useI18n } from "@/i18n";

interface NewThreadModalProps {
  isSubmitting: boolean;
  onClose: () => void;
  onSubmit: (title: string, body: string) => Promise<boolean>;
}

export function NewThreadModal({ isSubmitting, onClose, onSubmit }: NewThreadModalProps) {
  const { t } = useI18n();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const isValid = title.trim().length > 0 && body.trim().length >= 2;

  const handleSubmit = async () => {
    if (!isValid || isSubmitting) return;
    const ok = await onSubmit(title.trim(), body.trim());
    if (ok) onClose();
  };

  return (
    <ModalPortal onClose={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 dark:bg-[#151C12] dark:border dark:border-[#2A3624]">
        <div className="flex items-start justify-between mb-4">
          <div>
            <span className="text-[10px] font-bold tracking-wider text-[#66705B] uppercase block dark:text-[#8e9b82]">
              {t("forums.newDiscussion")}
            </span>
            <h2 className="text-lg font-bold font-bricolage text-[#292907] dark:text-[#ece9dd]">{t("forums.startThread")}</h2>
          </div>
          <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 cursor-pointer" aria-label={t("forums.close")}>
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label htmlFor="thread-title" className="block text-xs font-bold text-[#38452E] mb-1.5 dark:text-[#a1b898]">
              {t("forums.threadTitle")}
            </label>
            <input
              id="thread-title"
              type="text"
              value={title}
              maxLength={255}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={t("forums.titlePlaceholder")}
              className="w-full px-3 py-2.5 border border-[#E8E6DC] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5F8744] dark:border-[#333a2e] dark:bg-[#1e2318] dark:text-[#ece9dd]"
            />
          </div>
          <div>
            <label htmlFor="thread-body" className="block text-xs font-bold text-[#38452E] mb-1.5 dark:text-[#a1b898]">
              {t("forums.firstPost")}
            </label>
            <textarea
              id="thread-body"
              value={body}
              rows={4}
              maxLength={5000}
              onChange={(e) => setBody(e.target.value)}
              placeholder={t("forums.bodyPlaceholder")}
              className="w-full resize-none px-3 py-2.5 border border-[#E8E6DC] rounded-lg font-manrope text-sm focus:outline-none focus:ring-2 focus:ring-[#5F8744] dark:border-[#333a2e] dark:bg-[#1e2318] dark:text-[#ece9dd]"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2 border border-[#D8D8CC] rounded-lg text-xs font-bold text-[#38452E] hover:bg-gray-50 transition-colors cursor-pointer dark:border-[#3a4132] dark:text-[#c9ccbb] dark:hover:bg-[#242b1f]"
            >
              {t("forums.cancel")}
            </button>
            <button
              type="button"
              disabled={!isValid || isSubmitting}
              onClick={handleSubmit}
              className="px-4 py-2 bg-[#30402C] text-white rounded-lg text-xs font-bold hover:bg-[#42563A] disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              {t("forums.postDiscussion")}
            </button>
          </div>
        </div>
      </div>
    </ModalPortal>
  );
}
