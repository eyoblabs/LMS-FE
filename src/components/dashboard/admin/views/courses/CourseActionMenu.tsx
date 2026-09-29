"use client";

import React from "react";
import { MoreVertical, Eye, CheckCircle2, Ban, Archive, RotateCcw, Sparkles } from "lucide-react";
import { AdminCourse } from "@/types/admin/courses";
import { useI18n } from "@/i18n";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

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
  const { t } = useI18n();

  const itemClass =
    "w-full px-2.5 py-1.5 flex items-center gap-2.5 rounded-lg hover:bg-[#F8F7F0] dark:hover:bg-[#20291B] text-[#1E281C] dark:text-[#ECE9DD] transition-colors cursor-pointer text-xs outline-none focus:bg-[#F8F7F0] dark:focus:bg-[#20291B]";
  const iconClass = "w-3.5 h-3.5 text-[#7A8272] dark:text-[#9DA694] shrink-0";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="p-1.5 rounded-lg text-[#7B8573] hover:text-[#1E281C] dark:hover:text-[#ECE9DD] hover:bg-black/5 dark:hover:bg-white/5 data-[state=open]:bg-black/5 dark:data-[state=open]:bg-white/5 transition-colors cursor-pointer"
          title={t("adminCourses.moreActions")}
          aria-label={t("adminCourses.moreActions")}
        >
          <MoreVertical className="w-4 h-4" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        side={position}
        sideOffset={4}
        className="w-48 bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826] rounded-xl shadow-xl z-50 p-1 font-manrope text-xs"
      >
        <DropdownMenuItem
          onClick={() => onOpenDrawer(course)}
          className={itemClass}
        >
          <Eye className={iconClass} />
          <span>{t("adminCourses.viewDetails")}</span>
        </DropdownMenuItem>

        {course.reviewStatus !== "approved" && (
          <DropdownMenuItem
            onClick={() => onOpenModal("approve", course)}
            className={itemClass}
          >
            <Sparkles className={iconClass} />
            <span>{t("adminCourses.overrideApproval")}</span>
          </DropdownMenuItem>
        )}

        <DropdownMenuSeparator className="my-1 border-t border-[#EBE8DC]/60 dark:border-[#2C3826]/60" />

        {!course.isPublished ? (
          <DropdownMenuItem
            onClick={() => onOpenModal("publish", course)}
            className={itemClass}
          >
            <CheckCircle2 className={iconClass} />
            <span>{t("adminCourses.publishToLive")}</span>
          </DropdownMenuItem>
        ) : (
          <DropdownMenuItem
            onClick={() => onOpenModal("unpublish", course)}
            className={itemClass}
          >
            <Ban className={iconClass} />
            <span>{t("adminCourses.emergencyUnpublish")}</span>
          </DropdownMenuItem>
        )}

        {!course.isArchived ? (
          <DropdownMenuItem
            onClick={() => onOpenModal("archive", course)}
            className={itemClass}
          >
            <Archive className={iconClass} />
            <span>{t("adminCourses.archiveCourse")}</span>
          </DropdownMenuItem>
        ) : (
          <DropdownMenuItem
            onClick={() => onOpenModal("restore", course)}
            className={itemClass}
          >
            <RotateCcw className={iconClass} />
            <span>{t("adminCourses.restoreCourse")}</span>
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
