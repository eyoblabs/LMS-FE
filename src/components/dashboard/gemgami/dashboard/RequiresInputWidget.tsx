"use client";

import React from "react";
import Link from "next/link";
import { GemgamiSubmissionItem } from "@/types/gemgami/dashboard";
import { useI18n } from "@/i18n";

interface RequiresInputWidgetProps {
  items: GemgamiSubmissionItem[];
  isLoading?: boolean;
}

export function RequiresInputWidget({
  items,
  isLoading = false,
}: RequiresInputWidgetProps) {
  const { t } = useI18n();

  if (isLoading) {
    return (
      <div className="p-6 rounded-2xl bg-[#20271B] dark:bg-[#141A10] space-y-4 border border-[#2F3B29]">
        <div className="h-3 w-28 rounded shimmer" />
        <div className="h-7 w-36 rounded shimmer-strong" />
        <div className="h-4 w-full rounded shimmer" />
        <div className="h-10 w-full rounded-xl shimmer-medium" />
      </div>
    );
  }

  return (
    <div className="p-6 rounded-2xl bg-[#20271B] dark:bg-[#141A10] text-white shadow-sm space-y-4 border border-[#2F3B29]">
      <div className="space-y-1.5">
        <span className="block text-[10px] font-bold tracking-widest text-[#93A085] uppercase">
          {t("gemgamiDashboard.requiresInputTitle")}
        </span>

        <h3 className="text-2xl font-bold font-bricolage text-white">
          {items.length} {t("gemgamiDashboard.itemsWaiting")}
        </h3>

        <p className="text-xs text-[#C5CCBD] leading-relaxed">
          {t("gemgamiDashboard.requiresInputSub")}
        </p>
      </div>

      <Link
        href="/dashboard/gemgami/queue"
        className="block w-full py-3 px-4 rounded-xl bg-[#D9A441] hover:bg-[#c99534] text-[#292907] font-bold text-xs text-center shadow-xs transition-colors"
      >
        {t("gemgamiDashboard.startReviewingArrow")}
      </Link>
    </div>
  );
}
