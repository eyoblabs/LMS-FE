"use client";

import React, { useState } from "react";
import { MoreVertical, Eye, CheckCircle2, Ban, Archive, RotateCcw, Sparkles } from "lucide-react";
import { AdminCourse } from "@/types/admin/courses";
import { useI18n } from "@/i18n";

interface CourseActionMenuProps {
  course: AdminCourse;
  position?: "top" | "bottom";
  onOpenDrawer: (course: AdminCourse) => void;
  onOpenModal: (
    type: "publish" | "unpublish" | "archive" | "restore" | "approve" | "assignGemgami",
    course: AdminCourse
  ) => void;
}

export function CourseActionMenu({
  course,
  position = "bottom",
  onOpenDrawer,
  onOpenModal,
}: CourseActionMenuProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { t } = useI18n();

  const posClass = position === "top" ? "bottom-full mb-1" : "top-full mt-1";
  const itemClass =
    "w-full px-3 py-2 flex items-center gap-2.5 hover:bg-[#F8F7F0] dark:hover:bg-[#20291B] text-[#1E281C] dark:text-[#ECE9DD] transition-colors cursor-pointer text-xs";
  const iconClass = "w-3.5 h-3.5 text-[#7A8272] dark:text-[#9DA694] shrink-0";

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setMenuOpen(!menuOpen)}
        className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
          menuOpen
            ? "bg-black/5 dark:bg-white/5 text-[#1E281C] dark:text-[#ECE9DD]"
            : "text-[#7B8573] hover:text-[#1E281C] dark:hover:text-[#ECE9DD] hover:bg-black/5 dark:hover:bg-white/5"
        }`}
        title={t("adminCourses.moreActions")}
        aria-label={t("adminCourses.moreActions")}
      >
        <MoreVertical className="w-4 h-4" />
      </button>

      {menuOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setMenuOpen(false)} />
          <div
            className={`absolute right-0 ${posClass} w-48 bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826] rounded-xl shadow-lg z-50 py-1 text-left font-manrope text-xs divide-y divide-[#EBE8DC]/50 dark:divide-[#2C3826]/50`}
          >
            <div className="py-0.5">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenDrawer(course);
                }}
                className={itemClass}
              >
                <Eye className={iconClass} />
                <span>{t("adminCourses.viewDetails")}</span>
              </button>

              {course.reviewStatus !== "approved" && (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenModal("approve", course);
                  }}
                  className={itemClass}
                >
                  <Sparkles className={iconClass} />
                  <span>{t("adminCourses.overrideApproval")}</span>
                </button>
              )}
            </div>

            <div className="py-0.5">
              {!course.isPublished ? (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenModal("publish", course);
                  }}
                  className={itemClass}
                >
                  <CheckCircle2 className={iconClass} />
                  <span>{t("adminCourses.publishToLive")}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenModal("unpublish", course);
                  }}
                  className={itemClass}
                >
                  <Ban className={iconClass} />
                  <span>{t("adminCourses.emergencyUnpublish")}</span>
                </button>
              )}

              {!course.isArchived ? (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenModal("archive", course);
                  }}
                  className={itemClass}
                >
                  <Archive className={iconClass} />
                  <span>{t("adminCourses.archiveCourse")}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenModal("restore", course);
                  }}
                  className={itemClass}
                >
                  <RotateCcw className={iconClass} />
                  <span>{t("adminCourses.restoreCourse")}</span>
                </button>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
