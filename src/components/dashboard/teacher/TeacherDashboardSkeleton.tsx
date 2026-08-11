"use client";

import React from "react";
import { cn } from "@/lib/utils";

/* ── Pure CSS fast-moving shimmer placeholder ── */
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

/* ═══════════════════════════════════════════════════
   TeacherDashboardSkeleton
   Shown on first load of the Dashboard view (~1.8s)
   ═══════════════════════════════════════════════════ */
export function TeacherDashboardSkeleton() {
  return (
    <div className="content p-6 space-y-6" role="status" aria-label="Loading dashboard">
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
          <div
            key={i}
            className="bg-white border border-[#E8E6DC] rounded-xl p-4 space-y-3 shadow-xs"
          >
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
          <div className="bg-white border border-[#E8E6DC] rounded-xl p-6 space-y-5">
            <div className="flex justify-between items-center">
              <S h="1.25rem" w="11rem" tone="medium" />
              <S h="1rem" w="5rem" />
            </div>

            {/* Live session card */}
            <div className="border border-[#E3E5D8] rounded-xl p-5 bg-[#FAFBF5] space-y-4">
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
            <div className="p-4 border-t border-[#EFEEE7] flex items-center justify-between">
              <div className="space-y-2">
                <S h="1rem" w="12rem" tone="medium" />
                <S h="0.75rem" w="8rem" />
              </div>
              <S h="1.75rem" w="5rem" tone="medium" />
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white border border-[#E8E6DC] rounded-xl p-6 space-y-4">
            <div className="flex justify-between items-center">
              <S h="1.25rem" w="9rem" tone="medium" />
              <S h="1rem" w="4rem" />
            </div>
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center gap-3 py-2 border-t border-[#EFEEE7] first:border-0">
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
          <div className="bg-white border border-[#E8E6DC] rounded-xl p-6 space-y-4 text-center">
            <div className="flex justify-between items-center text-left">
              <S h="1rem" w="8rem" tone="medium" />
              <S h="1rem" w="4.5rem" />
            </div>
            <div className="py-4 flex justify-center">
              <S h="8rem" w="8rem" rounded="rounded-full" />
            </div>
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#E8E6DC]">
              <S h="2rem" w="100%" />
              <S h="2rem" w="100%" tone="medium" />
              <S h="2rem" w="100%" />
            </div>
            <S h="2.25rem" w="100%" rounded="rounded-lg" />
          </div>

          {/* Submissions Card */}
          <div className="bg-[#EFF2E5] border border-[#D6DCBF] rounded-xl p-5 space-y-3">
            <S h="0.75rem" w="7rem" tone="medium" />
            <S h="1.25rem" w="12rem" tone="strong" />
            <S h="0.875rem" w="10rem" tone="medium" />
            <S h="2.25rem" w="100%" rounded="rounded-lg" tone="strong" />
          </div>
        </div>
      </div>
      <span className="sr-only">Loading dashboard content</span>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   TeacherSectionSkeleton
   Shown when navigating between sidebar views (~550ms)
   ═══════════════════════════════════════════════════ */
export function TeacherSectionSkeleton() {
  return (
    <div
      className="content p-4 sm:p-6 space-y-6"
      role="status"
      aria-label="Loading section content"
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
        <div className="lg:col-span-2 bg-white border border-[#E8E6DC] rounded-xl p-6 space-y-5">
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

        <div className="bg-white border border-[#E8E6DC] rounded-xl p-6 space-y-4">
          <S h="1.25rem" w="8rem" tone="medium" />
          <S h="3rem" w="100%" />
          <S h="3rem" w="100%" />
          <S h="3rem" w="100%" />
        </div>
      </div>
      <span className="sr-only">Loading section content</span>
    </div>
  );
}
