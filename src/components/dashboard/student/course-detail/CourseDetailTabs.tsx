"use client";

import React from "react";
import { useI18n, type TranslationKey } from "@/i18n";
import { cn } from "@/lib/utils";

export const COURSE_TABS = ["Overview", "Content", "Assignments", "Assessments", "Discussion", "Resources", "Reviews"] as const;
export type CourseTab = (typeof COURSE_TABS)[number];

/** Tab values stay stable for state; only their rendered labels are localized. */
const TAB_LABEL_KEYS: Record<CourseTab, TranslationKey> = {
  Overview: "studentCourseDetail.tabOverview",
  Content: "studentCourseDetail.tabContent",
  Assignments: "studentCourseDetail.tabAssignments",
  Assessments: "studentCourseDetail.tabAssessments",
  Discussion: "studentCourseDetail.tabDiscussion",
  Resources: "studentCourseDetail.tabResources",
  Reviews: "studentCourseDetail.tabReviews",
};

interface CourseDetailTabsProps {
  activeTab: CourseTab;
  onTabChange: (tab: CourseTab) => void;
}

export function CourseDetailTabs({ activeTab, onTabChange }: CourseDetailTabsProps) {
  const { t } = useI18n();

  return (
    <div className="flex items-center gap-6 border-b border-[#EAE7DC] dark:border-[#2C3425] text-xs font-semibold overflow-x-auto scrollbar-none">
      {COURSE_TABS.map((tab) => {
        const isActive = activeTab === tab;
        return (
          <button
            key={tab}
            type="button"
            onClick={() => onTabChange(tab)}
            className={cn(
              "pb-3 whitespace-nowrap transition-colors relative cursor-pointer",
              isActive
                ? "text-[#1C2018] dark:text-[#ECF0E7] font-bold"
                : "text-[#757C6D] dark:text-[#9EA595] hover:text-[#1C2018] dark:hover:text-white"
            )}
          >
            {t(TAB_LABEL_KEYS[tab])}
            {isActive && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1C2018] dark:bg-[#ECF0E7] rounded-full" />
            )}
          </button>
        );
      })}
    </div>
  );
}
