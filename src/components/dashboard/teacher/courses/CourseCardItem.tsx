"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { MoreVertical, LayoutTemplate, Eye, BarChart2, Archive, ArchiveRestore, Trash2, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n";
import {
  LIFECYCLE_STAGES,
  stageFromCourseStatus,
  statusChipClass,
} from "./courseLifecycle";

export interface CourseCardData {
  id: string;
  title: string;
  titleAmharic?: string;
  type: "Long-Term Program" | "Short Course";
  delivery: "Assisted · Gemgami" | "Self-Service";
  categoryName: string;
  status: "Published" | "Under Review" | "Draft" | "Needs Revision" | "Archived";
  studentsCount: number;
  updatedTimeAgo: string;
  progressPercent?: number;
  /** Tailwind background class used when no thumbnail exists. */
  bannerClass?: string;
  thumbnail?: string;
}

interface CourseCardItemProps {
  course: CourseCardData;
  onOpenBuilder: (id: string) => void;
  onPreview?: (id: string) => void;
  onAnalytics?: (id: string) => void;
  onArchive?: (id: string) => void;
  onRestore?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export function CourseCardItem({
  course,
  onOpenBuilder,
  onPreview,
  onAnalytics,
  onArchive,
  onRestore,
  onDelete,
}: CourseCardItemProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    if (menuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuOpen]);

  const currentStage = stageFromCourseStatus(course.status);
  const currentIdx = LIFECYCLE_STAGES.findIndex((s) => s.key === currentStage);
  const { t } = useI18n();

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`${course.title} — ${t("courses.openInBuilder")}`}
      onClick={() => onOpenBuilder(course.id)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpenBuilder(course.id);
        }
      }}
      className="bg-white dark:bg-[#182015] border border-[#E8E6DC] dark:border-[#2A3624] rounded-2xl flex flex-col justify-between hover:border-[#D6DCBF] dark:hover:border-[#3E4F32] hover:shadow-md transition-all relative cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441] focus-visible:ring-offset-2"
    >
      {/* Top Banner — real thumbnail from R2 when present, brand color fallback */}
      <div
        className={cn(
          "relative h-32 sm:h-36 rounded-t-2xl",
          !course.thumbnail && (course.bannerClass ?? "bg-[#2D3F28]")
        )}
      >
        {course.thumbnail && (
          <div className="absolute inset-0 rounded-t-2xl overflow-hidden pointer-events-none">
            <Image
              src={course.thumbnail}
              alt={course.title ? `${course.title} thumbnail` : "Course thumbnail"}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-[#141C10]/60 to-[#141C10]/10"
            />
          </div>
        )}
        <div className="relative h-full p-4 flex justify-between items-start z-10">
          <span className="px-3 py-1 bg-white dark:bg-[#202B1D] text-[#292907] dark:text-[#ECE9DD] text-[11px] font-bold rounded-full shadow-xs border border-transparent dark:border-[#2A3624]">
            {course.type}
          </span>

          {/* 3-dots Menu Button */}
          <div className="relative" ref={menuRef} onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="w-8 h-8 rounded-full bg-black/30 text-white flex items-center justify-center hover:bg-black/50 transition-colors cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                setMenuOpen(!menuOpen);
              }}
            >
              <MoreVertical className="w-4 h-4" />
            </button>

            {/* Floating Dropdown */}
            {menuOpen && (
              <div className="absolute right-0 top-10 w-44 bg-white dark:bg-[#1C2518] border border-[#E8E6DC] dark:border-[#2A3624] rounded-xl shadow-2xl py-1.5 z-50 text-xs font-semibold animate-scaleUp">
                <button
                  type="button"
                  className="w-full text-left px-3.5 py-2 hover:bg-[#FAF9F3] dark:hover:bg-[#263221] text-[#292907] dark:text-[#ECE9DD] flex items-center gap-2 cursor-pointer transition-colors"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenBuilder(course.id);
                  }}
                >
                  <LayoutTemplate className="w-4 h-4 text-[#77796E] dark:text-[#A8AB9D]" />
                  {t("courses.menuOpenBuilder")}
                </button>
                <button
                  type="button"
                  className="w-full text-left px-3.5 py-2 hover:bg-[#FAF9F3] dark:hover:bg-[#263221] text-[#292907] dark:text-[#ECE9DD] flex items-center gap-2 cursor-pointer transition-colors"
                  onClick={() => {
                    setMenuOpen(false);
                    onPreview?.(course.id);
                  }}
                >
                  <Eye className="w-4 h-4 text-[#77796E] dark:text-[#A8AB9D]" />
                  {t("courses.menuPreview")}
                </button>
                <button
                  type="button"
                  className="w-full text-left px-3.5 py-2 hover:bg-[#FAF9F3] dark:hover:bg-[#263221] text-[#292907] dark:text-[#ECE9DD] flex items-center gap-2 cursor-pointer transition-colors"
                  onClick={() => {
                    setMenuOpen(false);
                    onAnalytics?.(course.id);
                  }}
                >
                  <BarChart2 className="w-4 h-4 text-[#77796E] dark:text-[#A8AB9D]" />
                  {t("courses.menuAnalytics")}
                </button>
                <div className="border-t border-[#F2F1EA] dark:border-[#2A3624] my-1" />
                {course.status === "Archived" ? (
                  <button
                    type="button"
                    className="w-full text-left px-3.5 py-2 hover:bg-[#FAF9F3] dark:hover:bg-[#263221] text-[#292907] dark:text-[#ECE9DD] flex items-center gap-2 cursor-pointer transition-colors"
                    onClick={() => {
                      setMenuOpen(false);
                      onRestore?.(course.id);
                    }}
                  >
                    <ArchiveRestore className="w-4 h-4 text-[#77796E] dark:text-[#A8AB9D]" />
                    {t("courses.menuRestore")}
                  </button>
                ) : (
                  <button
                    type="button"
                    className="w-full text-left px-3.5 py-2 hover:bg-[#FAF9F3] dark:hover:bg-[#263221] text-[#292907] dark:text-[#ECE9DD] flex items-center gap-2 cursor-pointer transition-colors"
                    onClick={() => {
                      setMenuOpen(false);
                      onArchive?.(course.id);
                    }}
                  >
                    <Archive className="w-4 h-4 text-[#77796E] dark:text-[#A8AB9D]" />
                    {t("courses.menuArchive")}
                  </button>
                )}
                <button
                  type="button"
                  className="w-full text-left px-3.5 py-2 hover:bg-red-50 dark:hover:bg-red-950/40 text-[#A33A2C] dark:text-red-400 flex items-center gap-2 cursor-pointer transition-colors"
                  onClick={() => {
                    setMenuOpen(false);
                    onDelete?.(course.id);
                  }}
                >
                  <Trash2 className="w-4 h-4 text-[#A33A2C] dark:text-red-400" />
                  {t("courses.menuDelete")}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <h3 className="font-bricolage text-sm sm:text-base leading-snug">
            <span className="group inline-flex items-start gap-1 text-left font-bold text-[#292907] hover:text-[#30402C] underline decoration-[#D9A441]/0 hover:decoration-[#D9A441] underline-offset-4 decoration-2 transition-colors">
              {course.title}
              <ArrowUpRight
                className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#B58127] opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                aria-hidden="true"
              />
            </span>
          </h3>
          <p className="text-xs text-[#77796E] font-medium mt-1">
            {course.delivery} · {course.categoryName}
          </p>
        </div>

        {/* Status Badge & pipeline progress */}
        <div className="space-y-2 pt-1">
          <div className="flex items-center justify-between gap-2">
            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${statusChipClass(course.status)}`}>
              ● {course.status}
            </span>
          </div>

          {/* Lifecycle dots: Draft · Submit · Review · Revision · Approved · Published */}
          <div
            className="flex items-center"
            role="img"
            aria-label={`Publishing progress: ${course.status}`}
            title={LIFECYCLE_STAGES.map((s, i) =>
              i < currentIdx ? `✓ ${s.label}` : i === currentIdx ? `● ${s.label} (current)` : s.label
            ).join("  →  ")}
          >
            {LIFECYCLE_STAGES.map((stage, idx) => (
              <React.Fragment key={stage.key}>
                {idx > 0 && (
                  <span
                    aria-hidden="true"
                    className={`h-px flex-1 ${idx <= currentIdx ? "bg-[#526B43]" : "bg-[#E3E5D8]"}`}
                  />
                )}
                <span
                  aria-hidden="true"
                  className={`rounded-full transition-all ${
                    idx < currentIdx
                      ? "w-2 h-2 bg-[#526B43]"
                      : idx === currentIdx
                      ? stage.key === "revision"
                        ? "w-2.5 h-2.5 bg-[#BF6A50] ring-4 ring-[#BF6A50]/15"
                        : "w-2.5 h-2.5 bg-[#D9A441] ring-4 ring-[#D9A441]/20"
                      : "w-2 h-2 bg-[#D8D8CC]"
                  }`}
                />
              </React.Fragment>
            ))}
          </div>

          {course.status === "Draft" && course.progressPercent !== undefined && (
            <div>
              <div className="flex justify-between text-[11px] text-[#77796E] mb-1 font-semibold">
                <span>Setup progress</span>
                <span>{course.progressPercent}%</span>
              </div>
              <div className="w-full bg-[#EBEAE4] h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-[#D9A441] h-full rounded-full transition-all duration-300"
                  style={{ width: `${course.progressPercent}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between text-xs text-[#77796E] pt-3 border-t border-[#F2F1EA]">
          <span>
            {course.studentsCount} {t("courses.students")}
          </span>
          <span>{course.updatedTimeAgo}</span>
        </div>
      </div>
    </div>
  );
}

