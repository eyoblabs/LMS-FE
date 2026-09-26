"use client";

import React from "react";
import { useI18n } from "@/i18n";
import { CourseProgressItem } from "@/types/student";
import { ProgressListItem } from "./ProgressListItem";

interface ProgressListProps {
  items: CourseProgressItem[];
}

export function ProgressList({ items }: ProgressListProps) {
  const { t } = useI18n();

  if (!items || items.length === 0) {
    return (
      <div className="bg-white dark:bg-[#1A2117] border border-[#E8E6DC] dark:border-[#2D3528] rounded-2xl p-8 text-center text-sm text-[#7A8272] dark:text-[#8D9685]">
        {t("studentProgress.empty")}
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-[#1A2117] border border-[#E8E6DC] dark:border-[#2D3528] rounded-2xl divide-y divide-[#E8E6DC] dark:divide-[#2D3528] overflow-hidden shadow-xs">
      {items.map((item) => (
        <ProgressListItem key={item.id} item={item} />
      ))}
    </div>
  );
}
