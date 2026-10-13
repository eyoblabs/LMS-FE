"use client";

import React from "react";
import Link from "next/link";
import { Play } from "lucide-react";
import { GemgamiLiveClassRequest } from "@/types/gemgami/dashboard";
import { useI18n } from "@/i18n";

interface UpcomingLiveClassesWidgetProps {
  items: GemgamiLiveClassRequest[];
  isLoading?: boolean;
}

function formatClassTime(dateStr: string): string {
  try {
    const d = new Date(dateStr);
    return d.toLocaleDateString(undefined, {
      month: "numeric",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
}

export function UpcomingLiveClassesWidget({
  items,
  isLoading = false,
}: UpcomingLiveClassesWidgetProps) {
  const { t } = useI18n();

  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-2xs space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold font-bricolage text-[#292907] dark:text-[#ECE9DD]">
          {t("gemgamiDashboard.liveClassRequestsTitle")}
        </h2>
        <Link
          href="/dashboard/gemgami/live-classes"
          className="text-xs font-semibold text-[#8C6D1F] dark:text-[#D9A441] hover:underline transition-all"
        >
          {t("gemgamiDashboard.viewAllQueue")} →
        </Link>
      </div>

      {isLoading ? (
        <div className="space-y-2.5">
          {[1, 2].map((i) => (
            <div
              key={i}
              className="flex items-center gap-3 p-2.5 rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22]"
            >
              <div className="w-8 h-8 rounded-lg shimmer shrink-0" />
              <div className="space-y-1.5 flex-1">
                <div className="h-3.5 w-40 rounded shimmer-medium" />
                <div className="h-3 w-28 rounded shimmer" />
              </div>
            </div>
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="py-6 text-center text-xs text-[#77796E] dark:text-[#A8AB9D]">
          {t("gemgamiDashboard.noLiveClasses")}
        </div>
      ) : (
        <div className="space-y-2">
          {items.map((item) => (
            <Link
              key={item.id}
              href="/dashboard/gemgami/live-classes"
              className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#FAF9F3] dark:hover:bg-[#20271B] transition-colors group"
            >
              <div className="w-8 h-8 rounded-lg bg-[#FAF9F3] dark:bg-[#232C1E] border border-[#E8E6DC] dark:border-[#2F3C28] flex items-center justify-center shrink-0 group-hover:bg-[#EAE8DE] transition-colors">
                <Play className="w-3.5 h-3.5 text-[#77796E] dark:text-[#A8AB9D] fill-current" />
              </div>

              <div className="min-w-0 flex-1 space-y-0.5">
                <p className="text-xs font-semibold text-[#292907] dark:text-[#ECE9DD] truncate group-hover:text-[#30402C] dark:group-hover:text-[#A4BA99]">
                  {item.title}
                </p>
                <p className="text-[11px] text-[#77796E] dark:text-[#A8AB9D] truncate">
                  {item.instructor} · {formatClassTime(item.scheduledAt)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
