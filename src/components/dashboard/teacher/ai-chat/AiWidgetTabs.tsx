"use client";

import React from "react";
import { MessageSquare, BookOpen, HelpCircle } from "lucide-react";
import { useI18n, TranslationKey } from "@/i18n";

export type WidgetTab = "chat" | "documents" | "quiz";

interface AiWidgetTabsProps {
  tab: WidgetTab;
  onSelectTab: (t: WidgetTab) => void;
}

const tabItems: { key: WidgetTab; labelKey: TranslationKey; icon: React.ReactNode }[] = [
  { key: "chat", labelKey: "aiChat.tabChat", icon: <MessageSquare className="w-3.5 h-3.5" /> },
  { key: "documents", labelKey: "aiChat.tabDocuments", icon: <BookOpen className="w-3.5 h-3.5" /> },
  { key: "quiz", labelKey: "aiChat.tabQuiz", icon: <HelpCircle className="w-3.5 h-3.5" /> },
];

export const AiWidgetTabs = ({ tab, onSelectTab }: AiWidgetTabsProps) => {
  const { t } = useI18n();
  return (
    <div className="flex border-b border-[#F2F1EA] text-[11px] font-bold shrink-0">
      {tabItems.map((item) => (
        <button
          key={item.key}
          type="button"
          onClick={() => onSelectTab(item.key)}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 transition-colors cursor-pointer ${tab === item.key
            ? "border-b-2 border-[#D9A441] text-[#30402C]"
            : "text-[#77796E] hover:text-[#292907]"
            }`}
        >
          {item.icon}
          {t(item.labelKey)}
        </button>
      ))}
    </div>
  );
}
