"use client";

import React from "react";

interface CourseCategoryBadgeProps {
  category: string;
}

export function CourseCategoryBadge({ category }: CourseCategoryBadgeProps) {
  const cat = (category || "theology").toLowerCase();

  const config: Record<string, { label: string; labelAmharic: string; color: string }> = {
    theology: {
      label: "Theology",
      labelAmharic: "ነገረ መለኮት",
      color: "bg-[#F3EFE6] text-[#8C6218] dark:bg-[#322A1E] dark:text-[#F3CA7E] border-[#E8DFC8] dark:border-[#4A3D28]",
    },
    language: {
      label: "Language",
      labelAmharic: "ግዕዝ / ቋንቋ",
      color: "bg-[#EDF5FD] text-[#1E568A] dark:bg-[#1A2634] dark:text-[#88BBE6] border-[#D0E2F5] dark:border-[#2C4158]",
    },
    liturgy: {
      label: "Liturgy",
      labelAmharic: "ሥርዓተ ቤተክርስቲያን",
      color: "bg-[#EAF1E7] text-[#2C5228] dark:bg-[#1E2C1C] dark:text-[#A9DEA5] border-[#CFE2CB] dark:border-[#2F472B]",
    },
    history: {
      label: "History",
      labelAmharic: "ታሪክ",
      color: "bg-[#FFF4E6] text-[#B85D00] dark:bg-[#332212] dark:text-[#F7A855] border-[#FEDBBA] dark:border-[#52351A]",
    },
    other: {
      label: "Other",
      labelAmharic: "ልዩ ልዩ",
      color: "bg-stone-100 text-stone-700 dark:bg-stone-800 dark:text-stone-300 border-stone-200 dark:border-stone-700",
    },
  };

  const item = config[cat] || {
    label: category.charAt(0).toUpperCase() + category.slice(1),
    labelAmharic: "",
    color: "bg-stone-100 text-stone-700 dark:bg-stone-800 dark:text-stone-300 border-stone-200 dark:border-stone-700",
  };

  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border select-none ${item.color}`}
    >
      <span>{item.label}</span>
      {item.labelAmharic && (
        <span className="opacity-70 font-normal normal-case">({item.labelAmharic})</span>
      )}
    </span>
  );
}
