"use client";

import React from "react";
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
        <svg viewBox="0 0 48 48" className="w-5 h-5" aria-hidden="true">
          <rect x="22.75" y="3.5" width="2.5" height="8.5" rx="1.25" fill="#F0C75E" />
          <circle cx="24" cy="4" r="2.75" fill="#F0C75E" />
          <rect
            x="8"
            y="12"
            width="32"
            height="28"
            rx="10"
            fill="#FFF9E8"
            stroke="#F0C75E"
            strokeWidth="1.5"
          />
          <g className="robot-eyes">
            <rect className="robot-eye" x="15.5" y="21" width="5.5" height="8" rx="2.75" fill="#30402C" />
            <rect className="robot-eye" x="27" y="21" width="5.5" height="8" rx="2.75" fill="#30402C" />
          </g>
          <rect x="21" y="33" width="6" height="2.5" rx="1.25" fill="#30402C" />
        </svg>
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
