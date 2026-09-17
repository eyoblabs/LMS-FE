"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface AssignmentDetailHeaderProps {
  title: string;
  courseTitle: string;
  instructorName: string;
  totalPoints: number;
  dueLabel: string;
}

export function AssignmentDetailHeader({
  title,
  courseTitle,
  instructorName,
  totalPoints,
  dueLabel,
}: AssignmentDetailHeaderProps) {
  return (
    <div className="space-y-4">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-1.5 text-xs text-[#7A8272] dark:text-[#8D9685]">
        <Link
          href="/dashboard/assignments"
          className="hover:text-[#263622] dark:hover:text-[#E8ECE2] transition-colors"
        >
          Assignments
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-[#A5AC9F]" />
        <span className="text-[#3A4034] dark:text-[#CBD5C0] font-medium truncate max-w-[280px] sm:max-w-md">
          {title}
        </span>
      </nav>

      {/* Due Badge */}
      <div>
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-[#FDE8E8] text-[#C53030] dark:bg-[#3D1D1D] dark:text-[#F87171]">
          {dueLabel}
        </span>
      </div>

      {/* Title & Metadata */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#1E231B] dark:text-[#F3F5EE] tracking-tight">
          {title}
        </h1>
        <p className="text-xs sm:text-sm text-[#7A8272] dark:text-[#8D9685] mt-1">
          {courseTitle} · {instructorName} · {totalPoints} points
        </p>
      </div>

      <div className="border-b border-[#E8E6DC] dark:border-[#2D3528]" />
    </div>
  );
}
