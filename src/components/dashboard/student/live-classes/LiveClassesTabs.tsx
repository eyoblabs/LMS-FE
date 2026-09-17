"use client";

import React from "react";
import { LiveClassTab } from "@/types/student";

interface LiveClassesTabsProps {
  activeTab: LiveClassTab;
  onTabChange: (tab: LiveClassTab) => void;
}

export function LiveClassesTabs({
  activeTab,
  onTabChange,
}: LiveClassesTabsProps) {
  const tabs: { id: LiveClassTab; label: string; hasDot?: boolean }[] = [
    { id: "upcoming", label: "Upcoming" },
    { id: "live", label: "Live now", hasDot: true },
    { id: "completed", label: "Completed" },
  ];

  return (
    <div className="flex items-center gap-6 border-b border-[#E8E6DC] dark:border-[#2D3528]">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTabChange(tab.id)}
            className={`pb-3 text-xs sm:text-sm transition-all relative flex items-center gap-1.5 ${
              isActive
                ? "text-[#1E231B] dark:text-[#F3F5EE] font-bold border-b-2 border-[#1E231B] dark:border-[#F3F5EE] -mb-px"
                : "text-[#7A8272] dark:text-[#8D9685] font-medium hover:text-[#1E231B] dark:hover:text-[#F3F5EE]"
            }`}
          >
            <span>{tab.label}</span>
            {tab.hasDot && (
              <span className="w-1.5 h-1.5 rounded-full bg-[#D93838]" />
            )}
          </button>
        );
      })}
    </div>
  );
}
