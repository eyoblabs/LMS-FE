"use client";

import React from "react";
import { Clock, BookOpen, Award, Edit3, Trash2, ArrowUpRight } from "lucide-react";
import { CurriculumModule } from "@/types/admin/academics";
import { cn } from "@/lib/utils";
import { useI18n, statusKey, CURRICULUM_LIFECYCLE_KEY } from "@/i18n";

interface CurriculumCardProps {
  module: CurriculumModule;
  onInspect: (mod: CurriculumModule) => void;
  onEdit: (mod: CurriculumModule) => void;
  onDelete: (id: string) => void;
}

const STATUS_STYLES: Record<string, string> = {
  Active: "bg-[#EAF1E7] text-[#2C5228] dark:bg-[#1E2C1C] dark:text-[#A9DEA5]",
  Draft: "bg-[#F3EFE6] text-[#8C6218] dark:bg-[#322A1E] dark:text-[#F3CA7E]",
  Review: "bg-[#FFF8EB] text-[#D9A441] dark:bg-[#2C2417] dark:text-[#EFC784]",
  Archived: "bg-[#F0EFEA] text-[#7A8272] dark:bg-[#282E24] dark:text-[#C5CCBE]",
};

export function CurriculumCard({ module, onInspect, onEdit, onDelete }: CurriculumCardProps) {
  const { t } = useI18n();

  return (
    <div className="p-5 rounded-2xl bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs hover:shadow-md transition-all flex flex-col justify-between font-manrope">
      <div>
        {/* Top Badges */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#F2F0E6] dark:bg-[#232C1F] text-[#555C4D] dark:text-[#C5CCBE]">
              {module.code}
            </span>
            <span className="text-[10px] font-semibold text-[#7B8573] dark:text-[#9DA694]">
              {t("adminCurriculum.yearSem", { year: module.academicYear, sem: module.semester })}
            </span>
          </div>
          <span
            className={cn(
              "px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase",
              STATUS_STYLES[module.status] || STATUS_STYLES.Active
            )}
          >
            {t(statusKey(CURRICULUM_LIFECYCLE_KEY, module.status, CURRICULUM_LIFECYCLE_KEY.Active))}
          </span>
        </div>

        {/* Titles */}
        <div className="mt-3">
          <h3 className="font-bold font-bricolage text-base text-[#1E281C] dark:text-[#ECE9DD] leading-snug">
            {module.title}
          </h3>
          <p className="font-semibold text-xs text-[#556B3A] dark:text-[#A3B88A] mt-0.5">
            {module.titleAmharic}
          </p>
          <p className="text-[10px] text-[#7B8573] dark:text-[#9DA694] mt-1 font-medium">
            {t("adminCurriculum.programLabel", { name: module.programName })}
          </p>
          <p className="text-[11px] text-[#7B8573] dark:text-[#9DA694] mt-2 line-clamp-2">
            {module.description}
          </p>
        </div>

        {/* 3-column Stats Strip */}
        <div className="grid grid-cols-3 gap-2 py-3 mt-4 border-t border-[#F0EFEA] dark:border-[#2A3424] text-center">
          <div className="p-2 rounded-xl bg-[#FAF9F5] dark:bg-[#1E271B]">
            <Award className="w-3.5 h-3.5 mx-auto text-[#D9A441] mb-1" />
            <p className="text-[11px] font-bold text-[#1E281C] dark:text-[#ECE9DD]">
              {t("adminCurriculum.creditsLabel", { n: module.credits })}
            </p>
            <p className="text-[9px] text-[#7B8573] dark:text-[#9DA694]">
              {t("adminCurriculum.minPass", { n: module.passingScore })}
            </p>
          </div>
          <div className="p-2 rounded-xl bg-[#FAF9F5] dark:bg-[#1E271B]">
            <Clock className="w-3.5 h-3.5 mx-auto text-[#7A8272] mb-1" />
            <p className="text-[11px] font-bold text-[#1E281C] dark:text-[#ECE9DD]">
              {t("adminCurriculum.hoursTotal", { n: module.lectureHours + module.practicalHours })}
            </p>
            <p className="text-[9px] text-[#7B8573] dark:text-[#9DA694]">
              {module.lectureHours}L / {module.practicalHours}P
            </p>
          </div>
          <div className="p-2 rounded-xl bg-[#FAF9F5] dark:bg-[#1E271B]">
            <BookOpen className="w-3.5 h-3.5 mx-auto text-[#2C5228] dark:text-[#A9DEA5] mb-1" />
            <p className="text-[11px] font-bold text-[#1E281C] dark:text-[#ECE9DD]">
              {t("adminCurriculum.lessonsLabel", { n: module.totalLessons })}
            </p>
            <p className="text-[9px] text-[#7B8573] dark:text-[#9DA694]">
              {t("adminCurriculum.syllabusUnits")}
            </p>
          </div>
        </div>

        {/* Competencies Preview Chips */}
        <div className="mt-3 flex flex-wrap gap-1">
          {module.competencies.slice(0, 3).map((comp) => (
            <span
              key={comp}
              className="px-2 py-0.5 rounded text-[9px] font-medium bg-[#F2F0E6] dark:bg-[#20271C] text-[#555C4D] dark:text-[#B9C2AF] truncate max-w-[150px]"
            >
              {comp}
            </span>
          ))}
          {module.competencies.length > 3 && (
            <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-[#E8E6DC] dark:bg-[#2A3424] text-[#7B8573]">
              +{module.competencies.length - 3}
            </span>
          )}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="flex items-center justify-between pt-3 mt-4 border-t border-[#F0EFEA] dark:border-[#2A3424]">
        <button
          type="button"
          onClick={() => onInspect(module)}
          className="text-xs font-bold text-[#2C5228] dark:text-[#A9DEA5] hover:underline flex items-center gap-1 cursor-pointer"
        >
          {t("adminCurriculum.inspectSyllabus")}
          <ArrowUpRight className="w-3 h-3" />
        </button>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onEdit(module)}
            className="p-1.5 rounded-lg text-[#7B8573] hover:text-[#292907] dark:hover:text-[#ECE9DD] hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
            title={t("adminCurriculum.editModuleTitle")}
          >
            <Edit3 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(module.id)}
            className="p-1.5 rounded-lg text-[#7B8573] hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors cursor-pointer"
            title={t("adminCurriculum.deleteModuleTitle")}
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
