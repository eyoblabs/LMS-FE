"use client";

import React from "react";
import { X, Sparkles } from "lucide-react";
import { useI18n } from "@/i18n";

interface CurriculumFormHeaderProps {
  isEditing: boolean;
  onCancel: () => void;
}

export function CurriculumFormHeader({ isEditing, onCancel }: CurriculumFormHeaderProps) {
  const { t } = useI18n();

  return (
    <div className="p-5 border-b border-[#EFEEE7] dark:border-[#2C3826] flex items-center justify-between shrink-0">
      <div className="flex items-center gap-2">
        <div className="p-2 rounded-xl bg-[#EAF1E7] text-[#2C5228] dark:bg-[#1E2C1C] dark:text-[#A9DEA5]">
          <Sparkles className="w-4 h-4 text-[#D9A441]" />
        </div>
        <div>
          <h3 className="font-bold font-bricolage text-base text-[#1E281C] dark:text-[#ECE9DD]">
            {isEditing ? t("adminCurriculum.formEditTitle") : t("adminCurriculum.formNewTitle")}
          </h3>
          <p className="text-[11px] text-[#7B8573] dark:text-[#9DA694]">
            {t("adminCurriculum.formSubtitle")}
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={onCancel}
        className="p-1.5 rounded-lg text-[#7B8573] hover:text-[#292907] dark:hover:text-[#ECE9DD] hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
