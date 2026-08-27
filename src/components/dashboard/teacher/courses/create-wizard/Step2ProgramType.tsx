"use client";

import React from "react";
import { BookOpen, HelpCircle } from "lucide-react";
import { useI18n } from "@/i18n";

interface Step2ProgramTypeProps {
  value: "long-term" | "short";
  onChange: (val: "long-term" | "short") => void;
}

export function Step2ProgramType({ value, onChange }: Step2ProgramTypeProps) {
  const { t } = useI18n();
  return (
    <div className="space-y-4">
      <p className="text-xs text-[#77796E] dark:text-[#9CA3AF] font-medium leading-relaxed">
        {t("courseCreation.programTypeTitle")}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Card 1: Long-Term Traditional */}
        <div
          onClick={() => onChange("long-term")}
          className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 ${
            value === "long-term"
              ? "border-[#7C976A] bg-[#EFF4EA] dark:bg-[#1E281A] dark:border-[#526F47] shadow-xs"
              : "border-[#E8E6DC] dark:border-[#2A3624] bg-white dark:bg-[#182015] hover:border-[#C9D1B9] dark:hover:border-[#3D5237]"
          }`}
        >
          <div className="w-10 h-10 rounded-xl bg-[#FDF6E2] dark:bg-[#2A2312] text-[#D9A441] border border-[#F5E4B3] dark:border-[#423416] flex items-center justify-center">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm font-bricolage text-[#292907] dark:text-[#F8F7F0]">
              {t("courseCreation.longTermTitle")}
            </h3>
            <p className="text-xs text-[#77796E] dark:text-[#9CA3AF] font-medium leading-relaxed mt-1.5">
              {t("courseCreation.longTermDesc")}
            </p>
          </div>
        </div>

        {/* Card 2: Short Course */}
        <div
          onClick={() => onChange("short")}
          className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 ${
            value === "short"
              ? "border-[#7C976A] bg-[#EFF4EA] dark:bg-[#1E281A] dark:border-[#526F47] shadow-xs"
              : "border-[#E8E6DC] dark:border-[#2A3624] bg-white dark:bg-[#182015] hover:border-[#C9D1B9] dark:hover:border-[#3D5237]"
          }`}
        >
          <div className="w-10 h-10 rounded-xl bg-[#FDF6E2] dark:bg-[#2A2312] text-[#D9A441] border border-[#F5E4B3] dark:border-[#423416] flex items-center justify-center">
            <HelpCircle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm font-bricolage text-[#292907] dark:text-[#F8F7F0]">
              {t("courseCreation.shortCourseTitle")}
            </h3>
            <p className="text-xs text-[#77796E] dark:text-[#9CA3AF] font-medium leading-relaxed mt-1.5">
              {t("courseCreation.shortCourseDesc")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
