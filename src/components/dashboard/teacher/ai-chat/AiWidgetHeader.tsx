"use client";

import React from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { useI18n } from "@/i18n";

interface AiWidgetHeaderProps {
  onClose: () => void;
}

export function AiWidgetHeader({ onClose }: AiWidgetHeaderProps) {
  const { t } = useI18n();
  return (
    <div className="bg-linear-to-r from-[#30402C] via-[#40572D] to-[#556B3A] px-4 py-3 flex items-center gap-3 shrink-0 header-shimmer">
      <div className="relative w-9 h-9 rounded-full bg-linear-to-br from-[#F0C75E] to-[#8C6B22] flex items-center justify-center shrink-0">
        <Image
          src="/icons/robot-face.svg"
          alt="AI Assistant"
          width={20}
          height={20}
          className="w-5 h-5"
        />
        <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#8FDF7A] border-2 border-[#40572D] animate-pulse" />
      </div>
      <div className="flex-1 min-w-0">
        <b className="text-white text-sm font-bricolage block leading-tight">{t("aiChat.assistantTitle")}</b>
        <span className="text-[10px] text-[#C9D4C0] flex items-center gap-1">
          {t("aiChat.onlineFromApprovedDocs")}
        </span>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label={t("aiChat.closeAssistant")}
        className="p-1.5 rounded-lg text-[#C9D4C0] hover:text-white hover:bg-[#3A473B] transition-colors cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
