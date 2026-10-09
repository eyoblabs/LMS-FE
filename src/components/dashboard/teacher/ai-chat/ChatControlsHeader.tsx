"use client";

import React from "react";
import { RefreshCw, Trash2, X } from "lucide-react";
import { AiAgentType, AiConversation } from "@/types/teacher";
import { useI18n, TranslationKey } from "@/i18n";

interface ChatControlsHeaderProps {
  agentType: AiAgentType;
  setAgentType: (a: AiAgentType) => void;
  activeConversationId?: string;
  conversations: AiConversation[];
  confirmDelete: boolean;
  onNewChat: () => void;
  onSelectConversation: (id: string | null) => void;
  onConfirmDelete: () => void;
  onCancelDelete: () => void;
  onRequestDelete: () => void;
}

const agentOptions: { value: AiAgentType; labelKey: TranslationKey; hintKey: TranslationKey }[] = [
  { value: "THEOLOGICAL_REASONER", labelKey: "aiChat.agentTheology", hintKey: "aiChat.agentTheologyHint" },
  { value: "GEEZ_TRANSLATOR", labelKey: "aiChat.agentGeez", hintKey: "aiChat.agentGeezHint" },
];

export function ChatControlsHeader({
  agentType,
  setAgentType,
  activeConversationId,
  conversations,
  confirmDelete,
  onNewChat,
  onSelectConversation,
  onConfirmDelete,
  onCancelDelete,
  onRequestDelete,
}: ChatControlsHeaderProps) {
  const { t } = useI18n();
  return (
    <div className="px-3 py-2 border-b border-[#F2F1EA] dark:border-[#283522] bg-[#FCFBF7] dark:bg-[#182015] shrink-0 space-y-2">
      <div className="flex items-center gap-2">
        <select
          value={agentType}
          onChange={(e) => setAgentType(e.target.value as AiAgentType)}
          className="flex-1 min-w-0 px-2 py-1.5 border border-[#E8E6DC] dark:border-[#283522] rounded-lg text-[11px] font-semibold text-[#38452E] dark:text-[#ECE9DD] bg-white dark:bg-[#121610] focus:outline-none focus:ring-2 focus:ring-[#5F8744]"
        >
          {agentOptions.map((a) => (
            <option key={a.value} value={a.value}>
              {t(a.labelKey)}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={onNewChat}
          className="flex items-center gap-1 px-2 py-1.5 bg-[#30402C] text-white text-[11px] font-bold rounded-lg hover:bg-[#42563A] transition-colors cursor-pointer"
        >
          <RefreshCw className="w-3 h-3" />
          {t("aiChat.newChat")}
        </button>
      </div>

      <div className="flex items-center gap-2">
        <select
          value={activeConversationId ?? "new"}
          onChange={(e) => onSelectConversation(e.target.value === "new" ? null : e.target.value)}
          className="flex-1 min-w-0 px-2 py-1.5 border border-[#E8E6DC] dark:border-[#283522] rounded-lg text-[11px] font-semibold text-[#38452E] dark:text-[#ECE9DD] bg-white dark:bg-[#121610] focus:outline-none focus:ring-2 focus:ring-[#5F8744]"
        >
          <option value="new">{t("aiChat.newChat")}</option>
          {conversations.map((c) => (
            <option key={c.id} value={c.id}>
              {c.title || "Untitled chat"}
            </option>
          ))}
        </select>
        {confirmDelete ? (
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={onConfirmDelete}
              className="px-2 py-1.5 bg-[#A33A2C] text-white text-[11px] font-bold rounded-lg hover:bg-[#8C2F22] transition-colors cursor-pointer"
            >
              Confirm
            </button>
            <button
              type="button"
              onClick={onCancelDelete}
              className="p-1.5 text-[#77796E] dark:text-[#A0A896] hover:text-[#292907] dark:hover:text-[#ECE9DD] rounded-lg hover:bg-[#F2F1EA] dark:hover:bg-[#283522] transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={onRequestDelete}
            disabled={!activeConversationId}
            className="p-1.5 text-[#A33A2C] dark:text-[#F87171] rounded-lg hover:bg-[#F8E3E3] dark:hover:bg-[#3D1E1B] transition-colors cursor-pointer disabled:opacity-40 shrink-0"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
