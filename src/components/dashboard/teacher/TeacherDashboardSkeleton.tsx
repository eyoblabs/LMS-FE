"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n";

/* ── Glass shimmer placeholder block ── */
type ShimmerTone = "soft" | "medium" | "strong";

interface ShimmerBlockProps {
  h: string;       // CSS height value
  w: string;       // CSS width value
  rounded?: string; // Tailwind rounded class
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

/* Glass card container used by both skeletons */
const glassCard =
  "bg-white/60 dark:bg-[#182015]/60 backdrop-blur-sm border border-[#E8E6DC]/60 dark:border-[#2A3624]/50 rounded-xl shadow-sm";

const glassCardInner =
  "bg-[#FAFBF5]/50 dark:bg-[#1E261B]/50 backdrop-blur-sm border border-[#E3E5D8]/50 dark:border-[#2A3624]/40 rounded-xl";

const glassDivider = "border-[#EFEEE7]/60 dark:border-[#2A3624]/50";


export const TeacherDashboardSkeleton = () => {
  const { t } = useI18n();
  return (
    <div className="content p-4 sm:p-6 space-y-6" role="status" aria-label={t("dashboard.loading")}>
      {/* HERO WELCOME HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-2">
        <div className="space-y-2">
          <S h="0.875rem" w="9rem" />
          <S h="2rem" w="16rem" tone="medium" />
          <S h="1rem" w="18rem" />
        </div>
        <div className="flex gap-2">
          <S h="2.25rem" w="6rem" rounded="rounded-lg" tone="medium" />
          <S h="2.25rem" w="8rem" rounded="rounded-lg" tone="strong" />
        </div>
      </div>

      {/* 4 KPI CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className={cn(glassCard, "p-4 space-y-3")}>
            <div className="flex justify-between items-start">
              <S h="0.875rem" w="6rem" />
              <S h="2rem" w="2rem" rounded="rounded-lg" tone="medium" />
            </div>
            <S h="2rem" w="5rem" tone="strong" />
            <S h="0.75rem" w="7rem" />
          </div>
        ))}
      </div>

      {/* MAIN DASHBOARD GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT — Schedule Panel */}
        <div className="lg:col-span-2 space-y-6">
          <div className={cn(glassCard, "p-6 space-y-5")}>
            <div className="flex justify-between items-center">
              <S h="1.25rem" w="11rem" tone="medium" />
              <S h="1rem" w="5rem" />
            </div>

            {/* Live session card */}
            <div className={cn(glassCardInner, "p-5 space-y-4")}>
              <div className="flex items-center justify-between">
                <S h="1rem" w="6rem" tone="medium" />
                <S h="1.25rem" w="5rem" rounded="rounded-full" tone="strong" />
              </div>
              <S h="1.5rem" w="75%" tone="medium" />
              <S h="1rem" w="50%" />
              <div className="flex items-center justify-between pt-2">
                <div className="flex -space-x-2">
                  <S h="1.5rem" w="1.5rem" rounded="rounded-full" tone="strong" />
                  <S h="1.5rem" w="1.5rem" rounded="rounded-full" tone="medium" />
                  <S h="1.5rem" w="1.5rem" rounded="rounded-full" />
                </div>
                <S h="2rem" w="6rem" rounded="rounded-lg" tone="strong" />
              </div>
            </div>

            {/* Secondary schedule item */}
            <div className={cn("p-4 border-t flex items-center justify-between", glassDivider)}>
              <div className="space-y-2">
                <S h="1rem" w="12rem" tone="medium" />
                <S h="0.75rem" w="8rem" />
              </div>
              <S h="1.75rem" w="5rem" tone="medium" />
            </div>
          </div>

          {/* Recent Activity */}
          <div className={cn(glassCard, "p-6 space-y-4")}>
            <div className="flex justify-between items-center">
              <S h="1.25rem" w="9rem" tone="medium" />
              <S h="1rem" w="4rem" />
            </div>
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className={cn("flex items-center gap-3 py-2 border-t first:border-0", glassDivider)}>
                <S h="2rem" w="2rem" rounded="rounded-full" tone={i % 2 === 0 ? "medium" : "soft"} />
                <div className="flex-1 space-y-1.5">
                  <S h="0.875rem" w={i % 2 === 0 ? "80%" : "70%"} tone="medium" />
                  <S h="0.625rem" w="4rem" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — Sidebar cards */}
        <div className="space-y-6">
          {/* Student Progress */}
          <div className={cn(glassCard, "p-6 space-y-4 text-center")}>
            <div className="flex justify-between items-center text-left">
              <S h="1rem" w="8rem" tone="medium" />
              <S h="1rem" w="4.5rem" />
            </div>
            <div className="py-4 flex justify-center">
              <S h="8rem" w="8rem" rounded="rounded-full" />
            </div>
            <div className={cn("grid grid-cols-3 gap-2 pt-2 border-t", glassDivider)}>
              <S h="2rem" w="100%" />
              <S h="2rem" w="100%" tone="medium" />
              <S h="2rem" w="100%" />
            </div>
            <S h="2.25rem" w="100%" rounded="rounded-lg" />
          </div>

          {/* Submissions Card */}
          <div className="bg-[#EFF2E5]/50 dark:bg-[#202B1D]/50 backdrop-blur-sm border border-[#D6DCBF]/50 dark:border-[#2A3624]/40 rounded-xl p-5 space-y-3">
            <S h="0.75rem" w="7rem" tone="medium" />
            <S h="1.25rem" w="12rem" tone="strong" />
            <S h="0.875rem" w="10rem" tone="medium" />
            <S h="2.25rem" w="100%" rounded="rounded-lg" tone="strong" />
          </div>
        </div>
      </div>
      <span className="sr-only">{t("dashboard.loadingContent")}</span>
    </div>
  );
}

export function TeacherSectionSkeleton() {
  const { t } = useI18n();
  return (
    <div
      className="content p-4 sm:p-6 space-y-6"
      role="status"
      aria-label={t("dashboard.loadingSection")}
    >
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <S h="0.875rem" w="7rem" />
          <S h="2rem" w="16rem" tone="medium" />
          <S h="1rem" w="min(20rem, 100%)" />
        </div>
        <S h="2.5rem" w="8rem" rounded="rounded-lg" tone="strong" />
      </div>

      {/* Content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className={cn("lg:col-span-2 p-6 space-y-5", glassCard)}>
          <div className="flex justify-between items-center">
            <S h="1.25rem" w="11rem" tone="medium" />
            <S h="1rem" w="5rem" />
          </div>
          <S h="13rem" w="100%" rounded="rounded-lg" />
          <div className="space-y-3">
            <S h="1rem" w="9rem" tone="medium" />
            <S h="2.5rem" w="100%" />
            <S h="2.5rem" w="100%" />
          </div>
        </div>

        <div className={cn("p-6 space-y-4", glassCard)}>
          <S h="1.25rem" w="8rem" tone="medium" />
          <S h="3rem" w="100%" />
          <S h="3rem" w="100%" />
          <S h="3rem" w="100%" />
        </div>
      </div>
      <span className="sr-only">{t("dashboard.loadingSection")}</span>
    </div>
  );
}


export function TeacherCourseCardSkeletonGrid({ count = 6 }: { count?: number }) {
  return (
    <div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
      role="status"
      aria-label="Loading courses"
    >
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="rounded-2xl overflow-hidden border border-[#E8E6DC] dark:border-[#2A3624] bg-white dark:bg-[#1C2218] p-4 space-y-4 shadow-2xs"
        >
          {/* Thumbnail shimmer from globals.css */}
          <div className="h-44 w-full rounded-xl shimmer-medium" />

          {/* Badge & category row */}
          <div className="flex items-center justify-between">
            <div className="h-5 w-20 rounded-full shimmer" />
            <div className="h-4 w-16 rounded shimmer" />
          </div>

          {/* Title & subtitle lines */}
          <div className="space-y-2">
            <div className="h-5 w-5/6 rounded shimmer-strong" />
            <div className="h-3.5 w-3/5 rounded shimmer" />
          </div>

          {/* Stats row */}
          <div className="flex items-center gap-4 pt-1">
            <div className="h-3.5 w-16 rounded shimmer" />
            <div className="h-3.5 w-14 rounded shimmer" />
          </div>

          {/* Action buttons footer */}
          <div className="flex gap-2 pt-3 border-t border-[#F2F1EC] dark:border-[#2A3624]">
            <div className="h-9 w-2/3 rounded-xl shimmer-medium" />
            <div className="h-9 w-1/3 rounded-xl shimmer" />
          </div>
        </div>
      ))}
    </div>
  );
}


export function TeacherListSkeleton({
  count = 4,
  columns = 2,
}: {
  count?: number;
  columns?: 1 | 2 | 3;
}) {
  const colClass =
    columns === 1
      ? "grid-cols-1"
      : columns === 3
        ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
        : "grid-cols-1 md:grid-cols-2";

  return (
    <div
      className={`grid ${colClass} gap-4`}
      role="status"
      aria-label="Loading items"
    >
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="rounded-2xl border border-[#E8E6DC] dark:border-[#2A3624] bg-white dark:bg-[#1C2218] p-5 shadow-2xs space-y-4"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-2 flex-1">
              <div className="h-5 w-3/4 rounded shimmer-strong" />
              <div className="h-3.5 w-1/2 rounded shimmer" />
            </div>
            <div className="h-6 w-16 rounded-full shimmer" />
          </div>

          <div className="space-y-2 pt-1">
            <div className="h-3 w-full rounded shimmer" />
            <div className="h-3 w-2/3 rounded shimmer" />
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-[#F2F1EC] dark:border-[#2A3624]">
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-full shimmer" />
              <div className="h-3.5 w-20 rounded shimmer" />
            </div>
            <div className="h-8 w-20 rounded-xl shimmer-medium" />
          </div>
        </div>
      ))}
    </div>
  );
}


export function TeacherTableSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <div
      className="bg-white dark:bg-[#1C2218] border border-[#E8E6DC] dark:border-[#2A3624] rounded-2xl overflow-hidden shadow-xs p-4 space-y-3"
      role="status"
      aria-label="Loading table data"
    >
      {/* Table header placeholder */}
      <div className="flex items-center justify-between pb-3 border-b border-[#EFEEE7] dark:border-[#2A3624] px-2">
        <div className="h-4 w-1/5 rounded shimmer-medium" />
        <div className="h-4 w-1/6 rounded shimmer" />
        <div className="h-4 w-1/6 rounded shimmer" />
        <div className="h-4 w-1/6 rounded shimmer" />
        <div className="h-4 w-12 rounded shimmer" />
      </div>

      {/* Row placeholders */}
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="flex items-center justify-between py-3 px-2 border-b border-[#F7F6F2] dark:border-[#242D20] last:border-0"
        >
          <div className="flex items-center gap-3 w-1/4">
            <div className="h-9 w-9 rounded-full shimmer-medium shrink-0" />
            <div className="space-y-1.5 flex-1">
              <div className="h-3.5 w-4/5 rounded shimmer-strong" />
              <div className="h-3 w-3/5 rounded shimmer" />
            </div>
          </div>
          <div className="h-3.5 w-1/6 rounded shimmer" />
          <div className="h-5 w-16 rounded-full shimmer" />
          <div className="h-3.5 w-1/6 rounded shimmer" />
          <div className="h-7 w-16 rounded-lg shimmer" />
        </div>
      ))}
    </div>
  );
}

export function TeacherChatThreadSkeleton() {
  return (
    <div className="flex flex-col space-y-4 py-4 w-full" role="status" aria-label="Loading chat messages">
      {/* 1. Incoming message */}
      <div className="flex items-end gap-2 justify-start max-w-[80%]">
        <div className="w-7 h-7 rounded-full shimmer shrink-0 mb-1" />
        <div className="rounded-2xl rounded-bl-xs p-3.5 space-y-2 bg-[#F0F3E8]/70 dark:bg-[#202B1D]/50 border border-[#E2E6D5]/60 dark:border-[#2A3624]/40 w-52">
          <div className="h-3 w-36 rounded shimmer-medium" />
          <div className="h-3 w-24 rounded shimmer" />
        </div>
      </div>

      {/* 2. Outgoing message */}
      <div className="flex items-end gap-2 justify-end self-end max-w-[80%]">
        <div className="rounded-2xl rounded-br-xs p-3.5 space-y-2 bg-[#30402C]/15 dark:bg-[#30402C]/30 border border-[#30402C]/20 w-64">
          <div className="h-3 w-48 rounded shimmer-strong" />
          <div className="h-3 w-32 rounded shimmer-medium" />
        </div>
      </div>

      {/* 3. Incoming voice / media */}
      <div className="flex items-end gap-2 justify-start max-w-[80%]">
        <div className="w-7 h-7 rounded-full shimmer shrink-0 mb-1" />
        <div className="rounded-2xl rounded-bl-xs p-3.5 flex items-center gap-3 bg-[#F0F3E8]/70 dark:bg-[#202B1D]/50 border border-[#E2E6D5]/60 dark:border-[#2A3624]/40 w-56">
          <div className="w-8 h-8 rounded-full shimmer-medium shrink-0" />
          <div className="flex-1 space-y-1.5">
            <div className="h-2 w-full rounded shimmer-medium" />
            <div className="h-2 w-16 rounded shimmer" />
          </div>
        </div>
      </div>

      {/* 4. Outgoing short reply */}
      <div className="flex items-end gap-2 justify-end self-end max-w-[80%]">
        <div className="rounded-2xl rounded-br-xs p-3.5 space-y-1.5 bg-[#30402C]/15 dark:bg-[#30402C]/30 border border-[#30402C]/20 w-40">
          <div className="h-3 w-28 rounded shimmer-strong" />
        </div>
      </div>

      {/* 5. Incoming message */}
      <div className="flex items-end gap-2 justify-start max-w-[80%]">
        <div className="w-7 h-7 rounded-full shimmer shrink-0 mb-1" />
        <div className="rounded-2xl rounded-bl-xs p-3.5 space-y-2 bg-[#F0F3E8]/70 dark:bg-[#202B1D]/50 border border-[#E2E6D5]/60 dark:border-[#2A3624]/40 w-60">
          <div className="h-3 w-48 rounded shimmer-medium" />
          <div className="h-3 w-40 rounded shimmer" />
        </div>
      </div>
    </div>
  );
}

export function TeacherConversationListSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="space-y-1 p-2" role="status" aria-label="Loading conversations">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="flex items-center gap-3 p-3 rounded-xl">
          <div className="w-11 h-11 rounded-full shimmer-medium shrink-0" />
          <div className="flex-1 space-y-2 min-w-0">
            <div className="flex justify-between items-center">
              <div className="h-3.5 w-28 rounded shimmer-strong" />
              <div className="h-2.5 w-10 rounded shimmer" />
            </div>
            <div className="h-3 w-40 rounded shimmer" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function TeacherStudentTableSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <div className="bg-white dark:bg-[#1C2218] border border-[#E8E6DC] dark:border-[#2A3624] rounded-2xl overflow-x-auto shadow-xs" role="status" aria-label="Loading student records">
      <table className="w-full text-left border-collapse text-xs">
        <thead>
          <tr className="border-b border-[#E8E6DC] dark:border-[#2A3624] bg-[#FAF9F3] dark:bg-[#182015] text-[10px] font-bold text-[#77796E] uppercase tracking-wider">
            <th className="py-3 px-4 w-10">
              <div className="w-4 h-4 rounded bg-[#E8E6DC]/80 dark:bg-[#2A3624]" />
            </th>
            <th className="py-3 px-4">Student</th>
            <th className="py-3 px-4">Enrolled Course</th>
            <th className="py-3 px-4">Progress</th>
            <th className="py-3 px-4">Attendance</th>
            <th className="py-3 px-4">Grade</th>
            <th className="py-3 px-4">Last Active</th>
            <th className="py-3 px-4 text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#EFEEE7] dark:divide-[#242D20]">
          {Array.from({ length: rows }).map((_, i) => (
            <tr key={i} className="hover:bg-[#FAFBF5] dark:hover:bg-[#1E261B] transition-colors">
              <td className="py-3.5 px-4">
                <div className="w-4 h-4 rounded bg-[#E8E6DC]/60 dark:bg-[#2A3624]" />
              </td>
              <td className="py-3.5 px-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full shimmer-medium shrink-0" />
                  <div className="space-y-1.5">
                    <div className="h-3.5 w-28 rounded shimmer-strong" />
                    <div className="h-2.5 w-20 rounded shimmer" />
                  </div>
                </div>
              </td>
              <td className="py-3.5 px-4">
                <div className="h-3.5 w-32 rounded shimmer" />
              </td>
              <td className="py-3.5 px-4 w-44">
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-2 rounded-full shimmer-medium overflow-hidden" />
                  <div className="h-3 w-7 rounded shimmer shrink-0" />
                </div>
              </td>
              <td className="py-3.5 px-4">
                <div className="h-3.5 w-12 rounded shimmer" />
              </td>
              <td className="py-3.5 px-4">
                <div className="h-5 w-8 rounded-full shimmer-strong" />
              </td>
              <td className="py-3.5 px-4">
                <div className="h-3.5 w-16 rounded shimmer" />
              </td>
              <td className="py-3.5 px-4 text-right">
                <div className="h-7 w-16 rounded-lg shimmer inline-block" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function TeacherStudentProgressSkeleton() {
  return (
    <div className="py-4 space-y-5" role="status" aria-label="Loading student progress">
      <div className="flex items-center justify-center gap-6 py-2">
        <div className="relative w-28 h-28 flex items-center justify-center">
          <div className="w-28 h-28 rounded-full shimmer-medium p-3 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-white dark:bg-[#1E261B]" />
          </div>
        </div>
        <div className="space-y-2.5">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full shimmer-strong" />
            <div className="h-3 w-20 rounded shimmer" />
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full shimmer-medium" />
            <div className="h-3 w-24 rounded shimmer" />
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full shimmer" />
            <div className="h-3 w-16 rounded shimmer" />
          </div>
        </div>
      </div>
      <div className="space-y-3 pt-2 border-t border-[#EFEEE7] dark:border-[#2A3624]">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full shimmer shrink-0" />
              <div className="h-3 w-24 rounded shimmer-medium" />
            </div>
            <div className="h-3 w-12 rounded shimmer" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function TeacherInsightCardsSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-3" role="status" aria-label="Loading progress insights">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="bg-white dark:bg-[#1C2218] border border-[#E8E6DC] dark:border-[#2A3624] rounded-xl p-4 sm:p-5 flex items-start gap-3.5 shadow-2xs"
        >
          <div className="w-9 h-9 rounded-lg shimmer-medium shrink-0" />
          <div className="flex-1 space-y-2 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <div className="h-4 w-40 rounded shimmer-strong" />
              <div className="h-4 w-16 rounded-full shimmer" />
            </div>
            <div className="h-3 w-5/6 rounded shimmer" />
            <div className="h-3 w-2/3 rounded shimmer" />
            <div className="flex items-center gap-3 pt-1">
              <div className="h-3 w-20 rounded shimmer" />
              <div className="h-3 w-16 rounded shimmer" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function TeacherNotificationsSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="bg-white dark:bg-[#1C2218] border border-[#E8E6DC] dark:border-[#2A3624] rounded-xl divide-y divide-[#EFEEE7] dark:divide-[#2A3624] overflow-hidden" role="status" aria-label="Loading notifications">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="p-4 sm:p-5 flex items-start gap-3.5">
          <div className="w-8 h-8 rounded-full shimmer-medium shrink-0" />
          <div className="flex-1 space-y-2 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <div className="h-3.5 w-44 rounded shimmer-strong" />
              <div className="h-3 w-16 rounded shimmer" />
            </div>
            <div className="h-3 w-3/4 rounded shimmer" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function TeacherModerationSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-3" role="status" aria-label="Loading moderation items">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="bg-white dark:bg-[#1C2218] border border-[#E8E6DC] dark:border-[#2A3624] rounded-xl p-4 sm:p-5 flex items-start gap-3.5 shadow-2xs"
        >
          <div className="w-9 h-9 rounded-lg shimmer-medium shrink-0" />
          <div className="flex-1 space-y-2.5 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <div className="h-4 w-36 rounded shimmer-strong" />
              <div className="h-5 w-20 rounded-full shimmer" />
            </div>
            <div className="h-3 w-full rounded shimmer" />
            <div className="h-3 w-3/4 rounded shimmer" />
            <div className="flex items-center justify-between pt-2">
              <div className="h-3 w-28 rounded shimmer" />
              <div className="flex items-center gap-2">
                <div className="h-7 w-20 rounded-lg shimmer-medium" />
                <div className="h-7 w-20 rounded-lg shimmer" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function TeacherAudioSubmissionsSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="bg-white dark:bg-[#1C2218] border border-[#E8E6DC] dark:border-[#2A3624] rounded-xl overflow-hidden shadow-2xs" role="status" aria-label="Loading audio submissions">
      <div className="px-4 sm:px-5 py-4 border-b border-[#F2F1EA] dark:border-[#2A3624] flex items-center gap-2">
        <div className="w-4 h-4 rounded shimmer" />
        <div className="h-4 w-36 rounded shimmer-medium" />
      </div>
      <div className="divide-y divide-[#F2F1EA] dark:divide-[#2A3624]">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="px-4 sm:px-5 py-3.5 flex items-center gap-3.5">
            <div className="w-8 h-8 rounded-lg shimmer-medium shrink-0" />
            <div className="flex-1 min-w-0 space-y-1.5">
              <div className="h-3.5 w-36 rounded shimmer-strong" />
              <div className="h-3 w-48 rounded shimmer" />
            </div>
            <div className="flex items-center gap-3">
              <div className="h-3.5 w-14 rounded shimmer" />
              <div className="h-7 w-20 rounded-lg shimmer-medium" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


