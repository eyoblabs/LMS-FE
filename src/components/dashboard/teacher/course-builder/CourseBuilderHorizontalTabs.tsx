"use client";

import React from "react";

export type BuilderTabKey =
  | "Basic Information"
  | "Pricing & Category"
  | "Modules & Lessons"
  | "Assignments"
  | "Quizzes"
  | "Live Classes";

interface CourseBuilderHorizontalTabsProps {
  activeTab: BuilderTabKey;
  onTabChange: (tab: BuilderTabKey) => void;
}

const tabs: BuilderTabKey[] = [
  "Basic Information",
  "Pricing & Category",
  "Modules & Lessons",
  "Assignments",
  "Quizzes",
  "Live Classes",
];

export function CourseBuilderHorizontalTabs({
  activeTab,
  onTabChange,
}: CourseBuilderHorizontalTabsProps) {
  return (
    <div className="border-b border-[#E8E6DC] flex gap-6 sm:gap-8 text-xs font-semibold overflow-x-auto">
      {tabs.map((tab) => (
        <button
          key={tab}
          type="button"
          className={`pb-3 whitespace-nowrap transition-colors cursor-pointer ${
            activeTab === tab
              ? "border-b-2 border-[#30402C] text-[#292907] font-bold"
              : "text-[#77796E] hover:text-[#292907]"
          }`}
          onClick={() => onTabChange(tab)}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
