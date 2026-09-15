"use client";

import React from "react";
import { useI18n, TranslationKey } from "@/i18n";
import { Button } from "@/components/ui/button";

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
    <div className="border-b border-[#E8E6DC] flex gap-6 sm:gap-8 text-xs font-semibold overflow-x-auto">
      {TAB_KEYS.map((key) => (
        <Button
          key={key}
          type="button"
          className={`pb-3 whitespace-nowrap transition-colors cursor-pointer ${activeTab === key
            ? "border-b-2  font-bold"
            : ""
            }`}
          onClick={() => onTabChange(key)}
        >
          {t(TAB_I18N[key])}
        </Button>
      ))}
    </div>
  );
}
