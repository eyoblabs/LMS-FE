"use client";

import React from "react";
import { Send, Loader2 } from "lucide-react";
import { useI18n } from "@/i18n";

interface ChatComposerProps {
  draft: string;
  isSending: boolean;
  onDraftChange: (val: string) => void;
  onSend: () => void;
}

export function ChatComposer({
  draft,
  isSending,
  onDraftChange,
  onSend,
}: ChatComposerProps) {
  const { t } = useI18n();
  return (
    <div className="border-t border-[#F2F1EA] dark:border-[#283522] p-3 bg-white dark:bg-[#182015] shrink-0">
      <div className="flex items-end gap-2">
        <textarea
          value={draft}
          onChange={(e) => onDraftChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              onSend();
            }
          }}
          placeholder={t("aiChat.askAssistant")}
          rows={1}
          className="flex-1 px-3.5 py-2.5 border border-[#E8E6DC] dark:border-[#283522] rounded-xl text-xs text-[#38452E] dark:text-[#ECE9DD] bg-white dark:bg-[#121610] focus:outline-none focus:ring-2 focus:ring-[#5F8744] resize-none placeholder:text-[#A1A397] dark:placeholder:text-[#8C9384] max-h-24"
        />
        <button
          type="button"
          onClick={onSend}
          disabled={!draft.trim() || isSending}
          className="p-2.5 bg-linear-to-br from-[#30402C] to-[#40572D] text-white rounded-xl hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-xs shrink-0"
        >
          {isSending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
}
