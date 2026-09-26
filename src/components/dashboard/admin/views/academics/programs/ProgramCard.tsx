"use client";

import React from "react";
import { Users, BookOpen, Clock, Edit3, Trash2, ArrowUpRight } from "lucide-react";
import { AcademicProgram, ProgramStatus } from "@/types/admin/academics";
import { cn } from "@/lib/utils";
import { useI18n, formatNumber, type TranslationKey } from "@/i18n";

interface ProgramCardProps {
  program: AcademicProgram;
  onInspect: (prog: AcademicProgram) => void;
  onEdit: (prog: AcademicProgram) => void;
  onDelete: (id: string) => void;
}

const STATUS_STYLES: Record<string, string> = {
  Active: "bg-[#EAF1E7] text-[#2C5228] dark:bg-[#1E2C1C] dark:text-[#A9DEA5]",
  Draft: "bg-[#F3EFE6] text-[#8C6218] dark:bg-[#322A1E] dark:text-[#F3CA7E]",
  Review: "bg-[#FFF8EB] text-[#D9A441] dark:bg-[#2C2417] dark:text-[#EFC784]",
  Archived: "bg-[#F0EFEA] text-[#7A8272] dark:bg-[#282E24] dark:text-[#C5CCBE]",
};

const STATUS_KEY: Record<ProgramStatus, TranslationKey> = {
  Active: "adminStatus.active",
  Draft: "adminStatus.draft",
  Review: "adminStatus.inReview",
  Archived: "adminStatus.archived",
};

export function ProgramCard({ program, onInspect, onEdit, onDelete }: ProgramCardProps) {
  const { t, language } = useI18n();
  return (
    <div className="p-5 rounded-2xl bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs hover:shadow-md transition-all flex flex-col justify-between font-manrope">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#F2F0E6] dark:bg-[#232C1F] text-[#555C4D] dark:text-[#C5CCBE]">
            {program.code}
          </span>
          <span
            className={cn(
              "px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase",
              STATUS_STYLES[program.status] || STATUS_STYLES.Active
            )}
          >
            {t(STATUS_KEY[program.status])}
          </span>
        </div>

        <div className="mt-3">
          <h3 className="font-bold font-bricolage text-base text-[#1E281C] dark:text-[#ECE9DD] leading-snug">
            {program.name}
          </h3>
          <p className="font-semibold text-xs text-[#556B3A] dark:text-[#A3B88A] mt-0.5">
            {program.nameAmharic}
          </p>
          <p className="text-[11px] text-[#7B8573] dark:text-[#9DA694] mt-2 line-clamp-2">
            {program.description}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 py-3 mt-4 border-t border-[#F0EFEA] dark:border-[#2A3424] text-center">
          <div className="p-2 rounded-xl bg-[#FAF9F5] dark:bg-[#1E271B]">
            <Clock className="w-3.5 h-3.5 mx-auto text-[#7A8272] mb-1" />
            <p className="text-[11px] font-bold text-[#1E281C] dark:text-[#ECE9DD]">
              {program.duration}
            </p>
            <p className="text-[9px] text-[#7B8573] dark:text-[#9DA694]">
              {t("adminPrograms.semesterCount", {
                n: formatNumber(program.totalSemesters, language),
              })}
            </p>
          </div>
          <div className="p-2 rounded-xl bg-[#FAF9F5] dark:bg-[#1E271B]">
            <Users className="w-3.5 h-3.5 mx-auto text-[#2C5228] mb-1" />
            <p className="text-[11px] font-bold text-[#1E281C] dark:text-[#ECE9DD]">
              {formatNumber(program.enrolledStudents, language)}
            </p>
            <p className="text-[9px] text-[#7B8573] dark:text-[#9DA694]">
              {t("adminPrograms.enrolled")}
            </p>
          </div>
          <div className="p-2 rounded-xl bg-[#FAF9F5] dark:bg-[#1E271B]">
            <BookOpen className="w-3.5 h-3.5 mx-auto text-[#8C6218] mb-1" />
            <p className="text-[11px] font-bold text-[#1E281C] dark:text-[#ECE9DD]">
              {formatNumber(program.courseCount, language)}
            </p>
            <p className="text-[9px] text-[#7B8573] dark:text-[#9DA694]">
              {t("adminPrograms.courses")}
            </p>
          </div>
        </div>
      </div>

      <div className="pt-3 mt-1 border-t border-[#F0EFEA] dark:border-[#2A3424] flex items-center justify-between">
        <span className="text-[11px] text-[#7B8573] dark:text-[#9DA694] truncate max-w-[150px]">
          {t("adminPrograms.leadLabel")}{" "}
          <strong className="text-[#1E281C] dark:text-[#ECE9DD]">{program.leadInstructor}</strong>
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onEdit(program)}
            className="p-1.5 rounded-lg text-[#7B8573] hover:text-[#292907] dark:hover:text-[#ECE9DD] hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
            title={t("adminCommon.edit")}
            aria-label={t("adminCommon.edit")}
          >
            <Edit3 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(program.id)}
            className="p-1.5 rounded-lg text-[#7B8573] hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors cursor-pointer"
            title={t("adminCommon.delete")}
            aria-label={t("adminCommon.delete")}
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onInspect(program)}
            className="ml-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-[#283C25] hover:bg-[#1E2E1B] text-white flex items-center gap-1 transition-colors cursor-pointer shadow-xs"
          >
            {t("adminNav.curriculum")}
            <ArrowUpRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
}
