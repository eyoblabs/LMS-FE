"use client";

import React from "react";
import { Lock, Check } from "lucide-react";
import { useI18n } from "@/i18n";
import { CourseCurriculumModule } from "@/types/student/courseDetail";

interface CourseContentSidebarProps {
  courseTitle: string;
  progressPercent: number;
  modules: CourseCurriculumModule[];
}

export function CourseContentSidebar({
  courseTitle,
  progressPercent,
  modules,
}: CourseContentSidebarProps) {
  const { t } = useI18n();

  return (
    <div className="p-5 rounded-2xl bg-white dark:bg-[#1C2218] border border-[#E7E5DB] dark:border-[#2C3425] shadow-2xs space-y-4">
      <div>
        <span className="text-[10px] font-bold tracking-wider uppercase text-[#888F80] dark:text-[#9EA596]">
          {t("studentClassroom.courseContent")}
        </span>
        <h2 className="text-sm font-bold text-[#1B2117] dark:text-[#EAEFE6] mt-0.5">
          {courseTitle}
        </h2>

        {/* Progress */}
        <div className="space-y-1.5 pt-2">
          <div className="w-full h-1.5 rounded-full bg-[#E5E2D5] dark:bg-[#2F3727] overflow-hidden">
            <div
              className="h-full bg-[#416834] rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span className="text-[10px] text-[#7A8172] dark:text-[#9DA495] font-medium block">
            {t("studentCommon.percentComplete", { n: progressPercent })}
          </span>
        </div>
      </div>

      {/* Curriculum Accordion */}
      <div className="space-y-4 divide-y divide-[#F0EDE2] dark:divide-[#283121] pt-1">
        {modules.map((mod) => (
          <div key={mod.id} className="pt-3 first:pt-0 space-y-2">
            <h3 className="text-xs font-bold text-[#1B2117] dark:text-[#ECF0E7]">
              {mod.title}
            </h3>

            <div className="space-y-1">
              {mod.items.map((item) => {
                if (item.isActive) {
                  return (
                    <div
                      key={item.id}
                      className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-[#E7EFE1] dark:bg-[#24331F] text-[#2D4226] dark:text-[#B2E2A6] text-xs font-semibold"
                    >
                      <span>→</span>
                      <span className="truncate">{item.title}</span>
                    </div>
                  );
                }

                if (item.isLocked) {
                  return (
                    <div
                      key={item.id}
                      className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[#858C7E] dark:text-[#979E90] text-xs font-medium opacity-80"
                    >
                      <Lock className="w-3 h-3 text-[#A0A798]" />
                      <span className="truncate">{item.title}</span>
                    </div>
                  );
                }

                return (
                  <div
                    key={item.id}
                    className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[#6E7566] dark:text-[#A3AA9A] text-xs font-medium"
                  >
                    <Check className="w-3 h-3 text-[#3B5E2F] dark:text-[#88C57C]" />
                    <span className="truncate">{item.title}</span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
