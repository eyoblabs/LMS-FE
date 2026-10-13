"use client";

import React from "react";
import { GemgamiCategoryStat } from "@/types/gemgami/analytics";
import { useI18n } from "@/i18n";
import { BookOpen } from "lucide-react";

interface GemgamiCategoryDistributionProps {
  categories: GemgamiCategoryStat[];
}

export function GemgamiCategoryDistribution({
  categories,
}: GemgamiCategoryDistributionProps) {
  const { t } = useI18n();

  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-xs space-y-5">
      <div className="flex items-center gap-2">
        <div className="p-2 rounded-xl bg-[#FAF9F5] dark:bg-[#202B1E] border border-[#E8E6DC] dark:border-[#2A2F22] text-[#30402C] dark:text-[#D9A441]">
          <BookOpen className="w-4 h-4" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-[#292907] dark:text-[#ECE9DD]">
            {t("gemgamiAnalytics.categoryTitle")}
          </h3>
          <p className="text-[11px] text-[#77796E] dark:text-[#A8AB9D]">
            {t("gemgamiAnalytics.categorySubtitle")}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {categories.map((cat) => (
          <div key={cat.category} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#292907] dark:text-[#ECE9DD]">
                {cat.category}
              </span>
              <span className="text-[#77796E] dark:text-[#A8AB9D]">
                {cat.count} ({cat.percentage}%)
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-black/5 dark:bg-white/5 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${cat.percentage}%`,
                  backgroundColor: cat.color,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
