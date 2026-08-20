"use client";

import React from "react";
import { teacherBuilderTabs } from "@/data/data";

interface CourseBuilderTabNavigationProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
}

export function CourseBuilderTabNavigation({
  currentTab,
  onSelectTab,
}: CourseBuilderTabNavigationProps) {
  return (
    <nav className="space-y-1">
      {teacherBuilderTabs.map((tab) => {
        const isActive = currentTab === tab;
        return (
          <button
            key={tab}
            type="button"
            className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              isActive
                ? "bg-[#30402C] text-white shadow-xs"
                : "text-[#565950] hover:bg-[#F4F6ED] hover:text-[#292907]"
            }`}
            onClick={() => onSelectTab(tab)}
          >
            {tab}
          </button>
        );
      })}
    </nav>
  );
}
