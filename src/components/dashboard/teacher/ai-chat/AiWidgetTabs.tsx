"use client";

import React from "react";
import { MessageSquare, BookOpen, HelpCircle } from "lucide-react";
import { useI18n, TranslationKey } from "@/i18n";

export type WidgetTab = "chat" | "documents" | "quiz";

interface AiWidgetTabsProps {
  tab: WidgetTab;
  onSelectTab: (t: WidgetTab) => void;
  showAdvanced?: boolean;
}

const tabItems: { key: WidgetTab; labelKey: TranslationKey; icon: React.ReactNode; advanced?: boolean }[] = [
  { key: "chat", labelKey: "aiChat.tabChat", icon: <MessageSquare className="w-3.5 h-3.5" /> },
  { key: "documents", labelKey: "aiChat.tabDocuments", icon: <BookOpen className="w-3.5 h-3.5" />, advanced: true },
  { key: "quiz", labelKey: "aiChat.tabQuiz", icon: <HelpCircle className="w-3.5 h-3.5" />, advanced: true },
];

export const AiWidgetTabs = ({ tab, onSelectTab, showAdvanced = true }: AiWidgetTabsProps) => {
  const { t } = useI18n();
  const items = showAdvanced ? tabItems : tabItems.filter((item) => !item.advanced);
  return (
    <div className="flex border-b border-[#F2F1EA] dark:border-[#283522] bg-white dark:bg-[#182015] text-[11px] font-bold shrink-0">
      {items.map((item) => (
        <button
          key={item.key}
          type="button"
          onClick={() => onSelectTab(item.key)}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 transition-colors cursor-pointer ${tab === item.key
            ? "border-b-2 border-[#D9A441] text-[#30402C] dark:text-[#E2C068]"
            : "text-[#77796E] hover:text-[#292907] dark:text-[#A0A896] dark:hover:text-[#ECE9DD]"
            }`}
        >
          {item.icon}
          {t(item.labelKey)}
        </button>
      ))}
    </div>
  );
}
