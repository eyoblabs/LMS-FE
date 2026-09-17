"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StudentCourseItem } from "@/types/student/courseDetail";

export function StudentCourseCard({ course }: { course: StudentCourseItem }) {
  return (
    <div className="flex flex-col rounded-2xl overflow-hidden border border-[#E7E5DB] dark:border-[#2C3425] bg-white dark:bg-[#1C2218] shadow-2xs group hover:border-[#D0CDC0] dark:hover:border-[#3C4733] transition-all">
      {/* Top Banner Thumbnail */}
      <div className="h-44 bg-[#44583E] dark:bg-[#2B3C26] relative flex items-center justify-center p-4 select-none overflow-hidden">
        {/* Decorative Watermark */}
        <div className="px-5 py-2 rounded-full border-2 border-[#D9A441]/50 bg-[#354830]/60 backdrop-blur-xs flex items-center gap-2 text-[#E7C77E] tracking-widest font-black text-2xl uppercase shadow-inner group-hover:scale-105 transition-transform duration-300">
          <span>Program</span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-1">
          <span className="text-xs text-[#707669] dark:text-[#A4AB9D] font-medium block">
            {course.instructor}
          </span>
          <h3 className="text-base font-bold text-[#1B2117] dark:text-[#ECF0E7] leading-snug">
            {course.title}
          </h3>
        </div>

        {/* Progress */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold text-[#2A3B24] dark:text-[#A9DD9C]">
            <div className="flex-1 h-1.5 rounded-full bg-[#E5E2D5] dark:bg-[#2F3727] overflow-hidden mr-3">
              <div
                className="h-full bg-[#416834] rounded-full transition-all duration-500"
                style={{ width: `${course.progressPercent}%` }}
              />
            </div>
            <span>{course.progressPercent}%</span>
          </div>
          <p className="text-[11px] text-[#7A8172] dark:text-[#9DA495] truncate">
            {course.currentLesson}
          </p>
        </div>

        {/* Action Button */}
        <Link
          href={`/dashboard/courses/${course.id}`}
          className="w-full py-2.5 px-4 rounded-xl bg-[#283922] text-white hover:bg-[#344A2C] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-xs"
        >
          <span>Continue learning</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
