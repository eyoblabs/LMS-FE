"use client";

import React, { useState, useRef, useEffect } from "react";
import { MoreVertical, LayoutTemplate, Eye, BarChart2, Trash2 } from "lucide-react";
import { Course } from "@/types/teacher";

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
  bannerColor?: string;
}

interface CourseCardItemProps {
  course: CourseCardData;
  onOpenBuilder: (id: string) => void;
  onPreview?: (id: string) => void;
  onAnalytics?: (id: string) => void;
  onArchive?: (id: string) => void;
}

export function CourseCardItem({
  course,
  onOpenBuilder,
  onPreview,
  onAnalytics,
  onArchive,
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

  const statusBadge = {
    Published: "bg-[#E0ECD7] text-[#477337]",
    "Under Review": "bg-[#F6E9C6] text-[#916818]",
    Draft: "bg-[#EBEAE4] text-[#6C6C64]",
    "Needs Revision": "bg-[#FCE3CF] text-[#9A5016]",
    Archived: "bg-[#EBEAE4] text-[#6C6C64]",
  }[course.status];

  return (
    <div className="bg-white border border-[#E8E6DC] rounded-2xl overflow-hidden flex flex-col justify-between hover:border-[#D6DCBF] hover:shadow-md transition-all relative">
      {/* Top Banner */}
      <div
        className="h-32 sm:h-36 relative p-4 flex justify-between items-start"
        style={{ backgroundColor: course.bannerColor || "#2D3F28" }}
      >
        <span className="px-3 py-1 bg-white text-[#292907] text-[11px] font-bold rounded-full shadow-xs">
          {course.type}
        </span>

        {/* 3-dots Menu Button */}
        <div className="relative" ref={menuRef}>
          <button
            type="button"
            className="w-8 h-8 rounded-full bg-black/25 text-white flex items-center justify-center hover:bg-black/40 transition-colors cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen(!menuOpen);
            }}
          >
            <MoreVertical className="w-4 h-4" />
          </button>

          {/* Floating Dropdown */}
          {menuOpen && (
            <div className="absolute right-0 top-10 w-44 bg-white border border-[#E8E6DC] rounded-xl shadow-xl py-1.5 z-50 text-xs font-semibold animate-scaleUp">
              <button
                type="button"
                className="w-full text-left px-3.5 py-2 hover:bg-[#FAF9F3] text-[#292907] flex items-center gap-2 cursor-pointer"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenBuilder(course.id);
                }}
              >
                <LayoutTemplate className="w-4 h-4 text-[#77796E]" />
                Open builder
              </button>
              <button
                type="button"
                className="w-full text-left px-3.5 py-2 hover:bg-[#FAF9F3] text-[#292907] flex items-center gap-2 cursor-pointer"
                onClick={() => {
                  setMenuOpen(false);
                  onPreview?.(course.id);
                }}
              >
                <Eye className="w-4 h-4 text-[#77796E]" />
                Preview
              </button>
              <button
                type="button"
                className="w-full text-left px-3.5 py-2 hover:bg-[#FAF9F3] text-[#292907] flex items-center gap-2 cursor-pointer"
                onClick={() => {
                  setMenuOpen(false);
                  onAnalytics?.(course.id);
                }}
              >
                <BarChart2 className="w-4 h-4 text-[#77796E]" />
                Analytics
              </button>
              <div className="border-t border-[#F2F1EA] my-1" />
              <button
                type="button"
                className="w-full text-left px-3.5 py-2 hover:bg-red-50 text-[#A33A2C] flex items-center gap-2 cursor-pointer"
                onClick={() => {
                  setMenuOpen(false);
                  onArchive?.(course.id);
                }}
              >
                <Trash2 className="w-4 h-4 text-[#A33A2C]" />
                Archive course
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <h3
            className="font-bold text-sm sm:text-base font-bricolage text-[#292907] leading-snug hover:text-[#30402C] cursor-pointer"
            onClick={() => onOpenBuilder(course.id)}
          >
            {course.title}
          </h3>
          <p className="text-xs text-[#77796E] font-medium mt-1">
            {course.delivery} · {course.categoryName}
          </p>
        </div>

        {/* Status Badge & Setup progress */}
        <div className="space-y-2 pt-1">
          <div className="flex items-center">
            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${statusBadge}`}>
              ● {course.status}
            </span>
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
          <span>{course.studentsCount} students</span>
          <span>{course.updatedTimeAgo}</span>
        </div>
      </div>
    </div>
  );
}
