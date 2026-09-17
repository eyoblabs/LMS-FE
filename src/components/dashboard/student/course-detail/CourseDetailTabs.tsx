"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

const TABS = ["Overview", "Content", "Assignments", "Assessments", "Discussion", "Resources"];

export function CourseDetailTabs() {
  const [activeTab, setActiveTab] = useState("Overview");

  return (
    <div className="flex items-center gap-6 border-b border-[#EAE7DC] dark:border-[#2C3425] text-xs font-semibold overflow-x-auto scrollbar-none">
      {TABS.map((tab) => {
        const isActive = activeTab === tab;
        return (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={cn(
              "pb-3 whitespace-nowrap transition-colors relative cursor-pointer",
              isActive
                ? "text-[#1C2018] dark:text-[#ECF0E7] font-bold"
                : "text-[#757C6D] dark:text-[#9EA595] hover:text-[#1C2018] dark:hover:text-white"
            )}
          >
            {tab}
            {isActive && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1C2018] dark:bg-[#ECF0E7] rounded-full" />
            )}
          </button>
        );
      })}
    </div>
  );
}
