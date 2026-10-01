"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n";

type ShimmerTone = "soft" | "medium" | "strong";

const toneClass: Record<ShimmerTone, string> = {
  soft: "shimmer",
  medium: "shimmer-medium",
  strong: "shimmer-strong",
};

function S({
  h,
  w,
  rounded = "rounded-lg",
  tone = "soft",
  className,
}: {
  h: string;
  w: string;
  rounded?: string;
  tone?: ShimmerTone;
  className?: string;
}) {
  return (
    <div
      className={cn(toneClass[tone], rounded, className)}
      style={{ height: h, width: w }}
    />
  );
}

const cardCls =
  "bg-white/70 dark:bg-[#182015]/60 backdrop-blur-sm border border-[#E8E6DC]/70 dark:border-[#2A3624]/50 rounded-2xl p-5 shadow-xs";

export function AdminDashboardSkeleton() {
  const { t } = useI18n();

  return (
    <div className="space-y-6" role="status" aria-label={t("adminDashboard.loadingLabel")}>
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <S h="0.75rem" w="9rem" />
          <S h="2rem" w="18rem" tone="medium" />
          <S h="0.875rem" w="15rem" />
        </div>
        <div className="flex gap-2">
          <S h="2.25rem" w="7rem" rounded="rounded-xl" tone="medium" />
          <S h="2.25rem" w="9rem" rounded="rounded-xl" tone="strong" />
        </div>
      </div>

      {/* Liturgical Card */}
      <div className={cn(cardCls, "h-24 flex items-center justify-between")}>
        <div className="space-y-2">
          <S h="0.875rem" w="11rem" tone="medium" />
          <S h="1.25rem" w="16rem" tone="strong" />
        </div>
        <S h="2rem" w="6rem" rounded="rounded-xl" />
      </div>

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className={cn(cardCls, "space-y-3")}>
            <div className="flex justify-between items-center">
              <S h="0.75rem" w="6rem" />
              <S h="2rem" w="2rem" rounded="rounded-xl" tone="medium" />
            </div>
            <S h="1.75rem" w="5.5rem" tone="strong" />
            <S h="0.75rem" w="7.5rem" />
          </div>
        ))}
      </div>

      {/* Middle Grid: Revenue (2/3) + Health & Storage (1/3) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className={cn(cardCls, "lg:col-span-2 h-80 space-y-4")}>
          <div className="flex justify-between items-center">
            <S h="1.25rem" w="10rem" tone="medium" />
            <S h="1.75rem" w="6rem" rounded="rounded-lg" />
          </div>
          <div className="h-56 flex items-end gap-3 pt-6">
            {[40, 65, 30, 85, 55, 95, 70, 80, 60, 90, 75, 85].map((pct, i) => (
              <div key={i} className="flex-1 flex flex-col justify-end h-full">
                <S h={`${pct}%`} w="100%" rounded="rounded-md" tone="medium" />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className={cn(cardCls, "h-36 space-y-3")}>
            <S h="1rem" w="8rem" tone="medium" />
            <S h="1.5rem" w="10rem" tone="strong" />
            <S h="0.75rem" w="6rem" />
          </div>
          <div className={cn(cardCls, "h-36 space-y-3")}>
            <S h="1rem" w="9rem" tone="medium" />
            <S h="1.5rem" w="7rem" tone="strong" />
            <S h="0.75rem" w="100%" rounded="rounded-full" tone="medium" />
          </div>
        </div>
      </div>

      {/* Bottom Grid: Workflow Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className={cn(cardCls, "h-48 space-y-4")}>
          <S h="1.25rem" w="11rem" tone="medium" />
          <div className="space-y-3">
            {[1, 2].map((i) => (
              <div key={i} className="flex items-center justify-between border-t border-[#F2F1EA] dark:border-[#2A3624] pt-3">
                <div className="space-y-1.5">
                  <S h="0.875rem" w="12rem" tone="strong" />
                  <S h="0.75rem" w="8rem" />
                </div>
                <S h="1.75rem" w="4.5rem" rounded="rounded-lg" tone="medium" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
