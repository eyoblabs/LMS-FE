"use client";

import React, { useState, useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { AdminCourse } from "@/types/admin/courses";
import { CourseStatusBadge } from "./CourseStatusBadge";
import { CourseCategoryBadge } from "./CourseCategoryBadge";
import { CourseDrawerOverviewTab } from "./CourseDrawerOverviewTab";
import { CourseDrawerLessonsTab } from "./CourseDrawerLessonsTab";
import { CourseDrawerGovernanceTab } from "./CourseDrawerGovernanceTab";

interface CourseDetailDrawerProps {
  course: AdminCourse | null;
  isOpen: boolean;
  onClose: () => void;
  onOpenModal: (
    type: "publish" | "unpublish" | "archive" | "restore" | "approve" | "assignGemgami",
    course: AdminCourse
  ) => void;
}

const emptySubscribe = () => () => {};

export function CourseDetailDrawer({
  course,
  isOpen,
  onClose,
  onOpenModal,
}: CourseDetailDrawerProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "lessons" | "governance">("overview");
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  if (!mounted || !isOpen || !course) return null;

  return createPortal(
    <div className="fixed inset-0 z-[99999] overflow-hidden font-manrope">
      <div
        className="fixed inset-0 bg-black/20 backdrop-blur-md transition-opacity"
        style={{ backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)" }}
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div
          className="relative w-screen max-w-xl bg-white dark:bg-[#1A2217] shadow-2xl border-l border-[#EBE8DC] dark:border-[#2C3826] flex flex-col justify-between overflow-hidden z-10"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-[#EBE8DC] dark:border-[#2C3826] flex items-start justify-between gap-3 bg-[#F8F7F0]/80 dark:bg-[#141B12]/80">
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                <CourseStatusBadge status={course.status} size="md" />
                <CourseCategoryBadge category={course.category} />
              </div>
              <h2 className="text-lg font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD] truncate">
                {course.title}
              </h2>
              {course.titleAmharic && (
                <p className="text-xs text-[#7B8573] dark:text-[#9DA694] truncate">{course.titleAmharic}</p>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-[#7B8573] hover:text-[#1E281C] dark:hover:text-[#ECE9DD] hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center px-4 sm:px-5 border-b border-[#EBE8DC] dark:border-[#2C3826] bg-white dark:bg-[#1A2217] text-xs font-semibold">
            <button
              type="button"
              onClick={() => setActiveTab("overview")}
              className={`py-3 px-3 border-b-2 transition-colors cursor-pointer ${
                activeTab === "overview"
                  ? "border-[#8C6218] dark:border-[#F3CA7E] text-[#8C6218] dark:text-[#F3CA7E]"
                  : "border-transparent text-[#7B8573] hover:text-[#1E281C] dark:hover:text-[#ECE9DD]"
              }`}
            >
              Overview
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("lessons")}
              className={`py-3 px-3 border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeTab === "lessons"
                  ? "border-[#8C6218] dark:border-[#F3CA7E] text-[#8C6218] dark:text-[#F3CA7E]"
                  : "border-transparent text-[#7B8573] hover:text-[#1E281C] dark:hover:text-[#ECE9DD]"
              }`}
            >
              <span>Lessons</span>
              <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-[#E8E6DC] dark:bg-[#2A3624] text-[#1E281C] dark:text-[#ECE9DD]">
                {course.lessons?.length || course.lessonsCount || 0}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("governance")}
              className={`py-3 px-3 border-b-2 transition-colors cursor-pointer ${
                activeTab === "governance"
                  ? "border-[#8C6218] dark:border-[#F3CA7E] text-[#8C6218] dark:text-[#F3CA7E]"
                  : "border-transparent text-[#7B8573] hover:text-[#1E281C] dark:hover:text-[#ECE9DD]"
              }`}
            >
              Governance
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5">
            {activeTab === "overview" && <CourseDrawerOverviewTab course={course} />}
            {activeTab === "lessons" && <CourseDrawerLessonsTab course={course} />}
            {activeTab === "governance" && <CourseDrawerGovernanceTab course={course} onOpenModal={onOpenModal} />}
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-[#EBE8DC] dark:border-[#2C3826] bg-[#F8F7F0]/80 dark:bg-[#141B12]/80 flex items-center justify-between text-xs">
            <span className="text-[#7B8573] dark:text-[#9DA694]">
              Last updated: {course.updatedAt ? course.updatedAt.split("T")[0] : "—"}
            </span>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-white dark:bg-[#1E271B] border border-[#E0DED4] dark:border-[#2D3A27] text-[#1E281C] dark:text-[#ECE9DD] rounded-xl font-semibold hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
