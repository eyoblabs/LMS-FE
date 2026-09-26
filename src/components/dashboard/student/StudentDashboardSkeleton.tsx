"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n";

type ShimmerTone = "soft" | "medium" | "strong";

interface ShimmerBlockProps {
  h: string;
  w: string;
  rounded?: string;
  tone?: ShimmerTone;
  className?: string;
}

const toneClass: Record<ShimmerTone, string> = {
  soft: "shimmer",
  medium: "shimmer-medium",
  strong: "shimmer-strong",
};

function S({ h, w, rounded = "rounded-md", tone = "soft", className }: ShimmerBlockProps) {
  return (
    <div
      className={cn(toneClass[tone], rounded, className)}
      style={{ height: h, width: w }}
    />
  );
}

const glassCard =
  "bg-white/60 dark:bg-[#182015]/60 backdrop-blur-sm border border-[#E8E6DC]/60 dark:border-[#2A3624]/50 rounded-2xl shadow-2xs";

const glassCardInner =
  "bg-[#FAFBF5]/50 dark:bg-[#1E261B]/50 backdrop-blur-sm border border-[#E3E5D8]/50 dark:border-[#2A3624]/40 rounded-xl";

/* Shown during shimmer phase after brand splash (~1.5s) and on route transitions. */
export function StudentDashboardSkeleton() {
  const { t } = useI18n();

  return (
    <div className="space-y-6 pb-12" role="status" aria-label={t("studentDashboard.loadingDashboard")}>
      {/* Greeting header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <S h="0.75rem" w="14rem" />
          <S h="2rem" w="16rem" tone="medium" />
          <S h="0.875rem" w="18rem" />
        </div>
        <S h="2.25rem" w="8rem" rounded="rounded-xl" tone="strong" />
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className={cn(glassCard, "p-5 space-y-3")}>
            <div className="flex items-center justify-between">
              <S h="0.75rem" w="6rem" />
              <S h="2rem" w="2rem" rounded="rounded-lg" tone="medium" />
            </div>
            <S h="1.75rem" w="4rem" tone="strong" />
            <S h="0.75rem" w="8rem" />
          </div>
        ))}
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left primary column */}
        <div className="lg:col-span-8 space-y-6">
          {/* Continue learning */}
          <div className={cn(glassCard, "p-6 space-y-4")}>
            <div className="flex items-center justify-between">
              <S h="1rem" w="10rem" tone="medium" />
              <S h="0.875rem" w="4rem" />
            </div>
            <div className={cn(glassCardInner, "p-5 space-y-3")}>
              <S h="0.75rem" w="8rem" tone="strong" />
              <S h="1.5rem" w="75%" tone="medium" />
              <S h="0.875rem" w="55%" />
              <S h="0.5rem" w="100%" rounded="rounded-full" />
            </div>
            <S h="0.75rem" w="12rem" />
          </div>

          {/* Upcoming classes */}
          <div className={cn(glassCard, "p-6 space-y-4")}>
            <div className="flex items-center justify-between">
              <S h="1rem" w="9rem" tone="medium" />
              <S h="0.875rem" w="4rem" />
            </div>
            {[1, 2].map((i) => (
              <div
                key={i}
                className="flex items-center gap-3 py-2 border-t border-[#EFEEE7]/60 dark:border-[#2A3624]/50 first:border-0"
              >
                <S h="2rem" w="3rem" rounded="rounded-lg" tone="medium" />
                <div className="flex-1 space-y-1.5">
                  <S h="0.875rem" w={i % 2 === 0 ? "70%" : "55%"} tone="medium" />
                  <S h="0.75rem" w="9rem" />
                </div>
              </div>
            ))}
          </div>

          {/* Assignments */}
          <div className={cn(glassCard, "p-6 space-y-4")}>
            <S h="1rem" w="9rem" tone="medium" />
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-3 py-2 border-t border-[#EFEEE7]/60 dark:border-[#2A3624]/50 first:border-0"
              >
                <div className="flex-1 space-y-1.5">
                  <S h="0.875rem" w={i % 3 === 0 ? "65%" : "50%"} tone="medium" />
                  <S h="0.75rem" w="8rem" />
                </div>
                <S h="1.5rem" w="6rem" rounded="rounded-full" tone="soft" />
              </div>
            ))}
          </div>
        </div>

        {/* Right secondary column */}
        <div className="lg:col-span-4 space-y-6">
          {/* Program progress */}
          <div className={cn(glassCard, "p-6 space-y-4")}>
            <div className="flex items-center justify-between">
              <div className="space-y-1.5">
                <S h="0.75rem" w="5rem" />
                <S h="1.25rem" w="7rem" tone="medium" />
              </div>
              <S h="2rem" w="2rem" rounded="rounded-full" tone="medium" />
            </div>
            <div className="flex items-center justify-center gap-4 py-2">
              <S h="7rem" w="7rem" rounded="rounded-full" tone="strong" />
              <div className="space-y-2.5">
                <S h="0.875rem" w="4rem" />
                <S h="0.875rem" w="5rem" tone="medium" />
                <S h="0.875rem" w="4.5rem" />
              </div>
            </div>
            <S h="2.25rem" w="100%" rounded="rounded-xl" tone="strong" />
          </div>

          {/* Quiz notice */}
          <div className={cn(glassCard, "p-5 space-y-3")}>
            <S h="0.875rem" w="6rem" tone="medium" />
            <S h="1.25rem" w="70%" tone="strong" />
            <S h="0.875rem" w="90%" />
          </div>

          {/* Certificates */}
          <div className={cn(glassCard, "p-5 space-y-3")}>
            <S h="0.875rem" w="6rem" tone="medium" />
            <S h="1.5rem" w="4rem" tone="strong" />
            <S h="0.75rem" w="9rem" />
          </div>
        </div>
      </div>
      <span className="sr-only">{t("studentDashboard.loadingDashboardContent")}</span>
    </div>
  );
}