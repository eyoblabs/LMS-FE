"use client";

import React from "react";
import { MessageSquare, BookOpen, HelpCircle } from "lucide-react";

export type WidgetTab = "chat" | "documents" | "quiz";

interface AiWidgetTabsProps {
  tab: WidgetTab;
  onSelectTab: (t: WidgetTab) => void;
}

const tabItems: { key: WidgetTab; label: string; icon: React.ReactNode }[] = [
  { key: "chat", label: "Chat", icon: <MessageSquare className="w-3.5 h-3.5" /> },
  { key: "documents", label: "Documents", icon: <BookOpen className="w-3.5 h-3.5" /> },
  { key: "quiz", label: "Quiz", icon: <HelpCircle className="w-3.5 h-3.5" /> },
];

export function AiWidgetTabs({ tab, onSelectTab }: AiWidgetTabsProps) {
  return (
    <div className="flex border-b border-[#F2F1EA] text-[11px] font-bold shrink-0">
      {tabItems.map((t) => (
        <button
          key={t.key}
          type="button"
          onClick={() => onSelectTab(t.key)}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 transition-colors cursor-pointer ${
            tab === t.key
              ? "border-b-2 border-[#D9A441] text-[#30402C]"
              : "text-[#77796E] hover:text-[#292907]"
          }`}
        >
          {t.icon}
          {t.label}
        </button>
      ))}
    </div>
  );
}
