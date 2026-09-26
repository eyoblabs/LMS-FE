"use client";

import React from "react";
import { useI18n, type TranslationKey } from "@/i18n";

interface CourseCategoryBadgeProps {
  category: string;
}

const CATEGORY_LABEL_KEY: Record<string, TranslationKey> = {
  theology: "adminCourses.categoryTheology",
  language: "adminCourses.categoryLanguage",
  liturgy: "adminCourses.categoryLiturgy",
  history: "adminCourses.categoryHistory",
  other: "adminCourses.categoryOther",
};

const NEUTRAL_COLOR =
  "bg-stone-100 text-stone-700 dark:bg-stone-800 dark:text-stone-300 border-stone-200 dark:border-stone-700";

const CATEGORY_COLOR: Record<string, string> = {
  theology:
    "bg-[#F3EFE6] text-[#8C6218] dark:bg-[#322A1E] dark:text-[#F3CA7E] border-[#E8DFC8] dark:border-[#4A3D28]",
  language:
    "bg-[#EDF5FD] text-[#1E568A] dark:bg-[#1A2634] dark:text-[#88BBE6] border-[#D0E2F5] dark:border-[#2C4158]",
  liturgy:
    "bg-[#EAF1E7] text-[#2C5228] dark:bg-[#1E2C1C] dark:text-[#A9DEA5] border-[#CFE2CB] dark:border-[#2F472B]",
  history:
    "bg-[#FFF4E6] text-[#B85D00] dark:bg-[#332212] dark:text-[#F7A855] border-[#FEDBBA] dark:border-[#52351A]",
};

export function CourseCategoryBadge({ category }: CourseCategoryBadgeProps) {
  const { t } = useI18n();
  const cat = (category || "theology").toLowerCase();
  const labelKey = CATEGORY_LABEL_KEY[cat];

  const label = labelKey
    ? t(labelKey)
    : category.charAt(0).toUpperCase() + category.slice(1);

  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border select-none ${CATEGORY_COLOR[cat] ?? NEUTRAL_COLOR}`}
    >
      {label}
    </span>
  );
}
