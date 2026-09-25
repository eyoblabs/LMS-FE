"use client";

import React from "react";
import { ShieldCheck, Sparkles, CheckCircle2, Ban, Archive, RotateCcw } from "lucide-react";
import { AdminCourse } from "@/types/admin/courses";

interface CourseDrawerGovernanceTabProps {
  course: AdminCourse;
  onOpenModal: (
    type: "publish" | "unpublish" | "archive" | "restore" | "approve" | "assignGemgami",
    course: AdminCourse
  ) => void;
}

export function CourseDrawerGovernanceTab({ course, onOpenModal }: CourseDrawerGovernanceTabProps) {
  const btnClass =
    "w-full p-3 rounded-xl bg-white dark:bg-[#1E271B] border border-[#E0DED4] dark:border-[#2D3A27] text-[#1E281C] dark:text-[#ECE9DD] font-medium text-xs flex items-center justify-between hover:bg-[#F8F7F0] dark:hover:bg-[#253020] transition-colors cursor-pointer shadow-2xs";
  const iconClass = "w-4 h-4 text-[#7A8272] dark:text-[#9DA694]";

  return (
    <div className="space-y-4 font-manrope text-xs">
      <div className="p-4 rounded-xl bg-[#F8F7F0] dark:bg-[#131911] border border-[#E0DED4] dark:border-[#2D3A27] space-y-2">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#8C6218] dark:text-[#F3CA7E]" />
          <h4 className="font-bold text-xs text-[#1E281C] dark:text-[#ECE9DD]">Theological & Quality Review Gate</h4>
        </div>
        <p className="text-xs text-[#7B8573] dark:text-[#9DA694]">
          Courses must pass vetting by the Gemgami Committee before public availability.
        </p>
        <div className="pt-1">
          <span className="text-[11px] font-bold text-[#1E281C] dark:text-[#ECE9DD]">
            Current Status: <span className="text-[#8C6218] dark:text-[#F3CA7E] uppercase">{course.reviewStatus.replace("_", " ")}</span>
          </span>
        </div>
      </div>

      <div className="space-y-2">
        <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694]">
          Administrative Lifecycle Actions
        </h4>

        {course.reviewStatus !== "approved" && (
          <button
            type="button"
            onClick={() => onOpenModal("approve", course)}
            className={btnClass}
          >
            <div className="flex items-center gap-2.5">
              <Sparkles className={iconClass} />
              <span>Override Approval</span>
            </div>
            <span className="text-[10px] uppercase font-bold text-[#7B8573] dark:text-[#9DA694]">Admin Bypass</span>
          </button>
        )}

        {!course.isPublished ? (
          <button
            type="button"
            onClick={() => onOpenModal("publish", course)}
            className={btnClass}
          >
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className={iconClass} />
              <span>Publish Course (Go Live)</span>
            </div>
            <span className="text-[10px] uppercase font-bold text-[#7B8573] dark:text-[#9DA694]">Live</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onOpenModal("unpublish", course)}
            className={btnClass}
          >
            <div className="flex items-center gap-2.5">
              <Ban className={iconClass} />
              <span>Emergency Unpublish (Take Offline)</span>
            </div>
            <span className="text-[10px] uppercase font-bold text-[#7B8573] dark:text-[#9DA694]">Hide</span>
          </button>
        )}

        {!course.isArchived ? (
          <button
            type="button"
            onClick={() => onOpenModal("archive", course)}
            className={btnClass}
          >
            <div className="flex items-center gap-2.5">
              <Archive className={iconClass} />
              <span>Archive Course</span>
            </div>
            <span className="text-[10px] uppercase font-bold text-[#7B8573] dark:text-[#9DA694]">Deactivate</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onOpenModal("restore", course)}
            className={btnClass}
          >
            <div className="flex items-center gap-2.5">
              <RotateCcw className={iconClass} />
              <span>Restore Course</span>
            </div>
            <span className="text-[10px] uppercase font-bold text-[#7B8573] dark:text-[#9DA694]">Reactivate</span>
          </button>
        )}
      </div>
    </div>
  );
}
