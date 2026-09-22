"use client";

import React from "react";
import { useI18n, TranslationKey } from "@/i18n";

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

const TAB_KEYS: BuilderTabKey[] = [
  "Basic Information",
  "Pricing & Category",
  "Modules & Lessons",
  "Assignments",
  "Quizzes",
  "Live Classes",
];

const TAB_I18N: Record<BuilderTabKey, TranslationKey> = {
  "Basic Information": "courseBuilder.tabBasicInfo",
  "Pricing & Category": "courseBuilder.tabPricingCategory",
  "Modules & Lessons": "courseBuilder.tabModulesLessons",
  "Assignments": "courseBuilder.tabAssignments",
  "Quizzes": "courseBuilder.tabQuizzes",
  "Live Classes": "courseBuilder.tabLiveClasses",
};

export const CourseBuilderHorizontalTabs = ({
  activeTab,
  onTabChange,
}: CourseBuilderHorizontalTabsProps) => {
  const { t } = useI18n();

  return (
    <div className="border-b border-[#E8E6DC] dark:border-[#384232] flex gap-6 sm:gap-8 text-sm overflow-x-auto scrollbar-none pt-2">
      {TAB_KEYS.map((key) => {
        const isActive = activeTab === key;
        return (
          <button
            key={key}
            type="button"
            className={`pb-3.5 pt-1 px-1 whitespace-nowrap transition-all cursor-pointer text-sm tracking-tight relative outline-none ${
              isActive
                ? "text-[#30402C] dark:text-[#EAEFE6] font-bold border-b-2 border-[#30402C] dark:border-[#86A873] -mb-px"
                : "text-[#707567] dark:text-[#A1A397] font-medium hover:text-[#292907] dark:hover:text-[#F8F7F0] border-b-2 border-transparent"
            }`}
            onClick={() => onTabChange(key)}
          >
            {t(TAB_I18N[key])}
          </button>
        );
      })}
    </div>
  );
};
