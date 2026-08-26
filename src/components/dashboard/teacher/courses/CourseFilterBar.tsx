"use client";

import React from "react";
import { SlidersHorizontal } from "lucide-react";
import { useI18n } from "@/i18n";

export type StatusTabKey =
  | "All Courses"
  | "Drafts"
  | "Under Review"
  | "Needs Revision"
  | "Published"
  | "Archived";

export type FilterPillKey =
  | "all"
  | "long-term"
  | "short"
  | "self-service"
  | "assisted";

interface CourseFilterBarProps {
  activeTab: StatusTabKey;
  activePill: FilterPillKey;
  tabCounts: Record<StatusTabKey, number>;
  onTabChange: (tab: StatusTabKey) => void;
  onPillChange: (pill: FilterPillKey) => void;
}

export function CourseFilterBar({
  activeTab,
  activePill,
  tabCounts,
  onTabChange,
  onPillChange,
}: CourseFilterBarProps) {
  const { t } = useI18n();

  const tabs: { key: StatusTabKey; label: string }[] = [
    { key: "All Courses", label: `${t("courses.tabAll")} (${tabCounts["All Courses"]})` },
    { key: "Drafts", label: `${t("courses.tabDrafts")} (${tabCounts.Drafts})` },
    { key: "Under Review", label: `${t("courses.tabUnderReview")} (${tabCounts["Under Review"]})` },
    { key: "Needs Revision", label: `${t("courses.tabNeedsRevision")} (${tabCounts["Needs Revision"]})` },
    { key: "Published", label: `${t("courses.tabPublished")} (${tabCounts.Published})` },
    { key: "Archived", label: `${t("courses.tabArchived")} (${tabCounts.Archived})` },
  ];

  const pills: { key: FilterPillKey; label: string }[] = [
    { key: "long-term", label: t("courses.pillLongTerm") },
    { key: "short", label: t("courses.pillShort") },
    { key: "self-service", label: t("courses.pillSelfService") },
    { key: "assisted", label: t("courses.pillAssisted") },
  ];

  return (
    <div className="space-y-4">
      {/* Status Underline Tabs */}
      <div className="border-b border-[#E8E6DC] flex gap-4 sm:gap-6 text-xs font-semibold overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`pb-3 whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === tab.key
                ? "border-b-2 border-[#30402C] text-[#292907] font-bold"
                : "text-[#77796E] hover:text-[#292907]"
            }`}
            onClick={() => onTabChange(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Filter Pills Row */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => onPillChange("all")}
          className={`px-3 py-1.5 rounded-full font-bold flex items-center gap-1.5 border transition-all cursor-pointer ${
            activePill === "all"
              ? "bg-[#FDF6E2] text-[#856519] border-[#E8D49E]"
              : "bg-white text-[#565950] border-[#E8E6DC] hover:bg-[#FAF9F3]"
          }`}
        >
          <SlidersHorizontal className="w-3 h-3" />
          {t("courses.filters")}
        </button>

        {pills.map((p) => (
          <button
            key={p.key}
            type="button"
            onClick={() => onPillChange(activePill === p.key ? "all" : p.key)}
            className={`px-3.5 py-1.5 rounded-full font-semibold border transition-all cursor-pointer ${
              activePill === p.key
                ? "bg-[#30402C] text-white border-[#30402C]"
                : "bg-white text-[#565950] border-[#E8E6DC] hover:bg-[#FAF9F3]"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>
    </div>
  );
}
