"use client";

import React, { useState, useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { X, BookOpen, Clock, Users, Award, ShieldCheck } from "lucide-react";
import { AcademicProgram } from "@/types/admin/academics";
import { ProgramDrawerCoursesTab } from "./ProgramDrawerCoursesTab";
import { useI18n, formatNumber, type TranslationKey } from "@/i18n";

interface ProgramDetailDrawerProps {
  program: AcademicProgram | null;
  isOpen: boolean;
  onClose: () => void;
}

const emptySubscribe = () => () => {};

/** Tab ids stay stable so tab state never depends on translated text. */
const DRAWER_TABS = ["Overview", "Curriculum"] as const;

const TAB_LABEL_KEY: Record<(typeof DRAWER_TABS)[number], TranslationKey> = {
  Overview: "adminCourses.tabOverview",
  Curriculum: "adminNav.curriculum",
};

export function ProgramDetailDrawer({ program, isOpen, onClose }: ProgramDetailDrawerProps) {
  const { t, language } = useI18n();
  const [activeTab, setActiveTab] = useState<(typeof DRAWER_TABS)[number]>("Overview");
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  if (!mounted || !isOpen || !program) return null;

  return createPortal(
    <div className="fixed inset-0 z-[99999] flex justify-end font-manrope" onClick={onClose}>
      <div className="absolute inset-0 bg-black/20 backdrop-blur-md" />
      <div
        className="relative w-full max-w-md bg-white dark:bg-[#182016] text-[#292907] dark:text-[#ECE9DD] shadow-2xl flex flex-col h-full z-10 border-l border-[#EFEEE7] dark:border-[#2C3826]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-[#EFEEE7] dark:border-[#2A3424] flex items-center justify-between shrink-0 bg-[#FAFAF6] dark:bg-[#1E271B]">
          <div className="min-w-0 pr-2">
            <span className="font-mono text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#F2F0E6] dark:bg-[#232C1F] text-[#555C4D] dark:text-[#C5CCBE]">
              {program.code}
            </span>
            <h3 className="text-sm font-bold font-bricolage text-[#292907] dark:text-[#ECE9DD] truncate mt-1">
              {program.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-full flex items-center justify-center text-gray-400 hover:text-[#292907] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 border-b border-[#E8E6DC] dark:border-[#2A3424] flex gap-5 text-xs font-semibold shrink-0 pt-2">
          {DRAWER_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`pb-2.5 transition-colors cursor-pointer relative ${
                activeTab === tab
                  ? "text-[#292907] dark:text-[#ECE9DD] font-bold"
                  : "text-[#77796E] dark:text-[#9DA694]"
              }`}
            >
              {t(TAB_LABEL_KEY[tab])}
              {activeTab === tab && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#292907] dark:bg-[#ECE9DD] rounded-full" />
              )}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs">
          {activeTab === "Overview" ? (
            <>
              <div className="p-3.5 rounded-xl bg-[#F8F7F0] dark:bg-[#1E2519] border border-[#E8E6DC] dark:border-[#2A3424] space-y-1">
                <p className="font-bold text-[#1E281C] dark:text-[#ECE9DD]">{program.nameAmharic}</p>
                <p className="text-[#626A59] dark:text-[#A7B09F] text-[11px] leading-relaxed">
                  {program.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="p-3 rounded-xl bg-[#F6F5F0] dark:bg-[#1F271B] border border-[#EBE8DC] dark:border-[#2A3424]">
                  <Clock className="w-4 h-4 text-[#556B3A] mb-1" />
                  <p className="text-[10px] text-[#7B8573] dark:text-[#9DA694]">{t("adminPrograms.colDuration")}</p>
                  <p className="font-bold text-[#1E281C] dark:text-[#ECE9DD]">{program.duration}</p>
                </div>
                <div className="p-3 rounded-xl bg-[#F6F5F0] dark:bg-[#1F271B] border border-[#EBE8DC] dark:border-[#2A3424]">
                  <Award className="w-4 h-4 text-[#8C6218] mb-1" />
                  <p className="text-[10px] text-[#7B8573] dark:text-[#9DA694]">{t("adminPrograms.totalCredits")}</p>
                  <p className="font-bold text-[#1E281C] dark:text-[#ECE9DD]">
                    {t("adminPrograms.creditsUnit", { n: formatNumber(program.totalCredits, language) })}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-[#F6F5F0] dark:bg-[#1F271B] border border-[#EBE8DC] dark:border-[#2A3424]">
                  <Users className="w-4 h-4 text-[#2C5228] mb-1" />
                  <p className="text-[10px] text-[#7B8573] dark:text-[#9DA694]">{t("adminPrograms.enrolledCohort")}</p>
                  <p className="font-bold text-[#1E281C] dark:text-[#ECE9DD]">
                    {t("adminPrograms.studentsUnit", { n: formatNumber(program.enrolledStudents, language) })}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-[#F6F5F0] dark:bg-[#1F271B] border border-[#EBE8DC] dark:border-[#2A3424]">
                  <BookOpen className="w-4 h-4 text-[#1E568A] mb-1" />
                  <p className="text-[10px] text-[#7B8573] dark:text-[#9DA694]">{t("adminPrograms.curriculumCourses")}</p>
                  <p className="font-bold text-[#1E281C] dark:text-[#ECE9DD]">
                    {t("adminPrograms.coursesUnit", { n: formatNumber(program.courseCount, language) })}
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#F6F5F0] dark:bg-[#1F271B] border border-[#EBE8DC] dark:border-[#2A3424] space-y-1.5">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#283C25] dark:text-[#96A886]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {t("adminPrograms.governanceTitle")}
                </div>
                <p className="text-[#626A59] dark:text-[#A7B09F] text-[11px]">
                  {t("adminPrograms.leadLabel")} <strong>{program.leadInstructor}</strong>
                </p>
                <p className="text-[#626A59] dark:text-[#A7B09F] text-[11px]">
                  {t("adminPrograms.colDepartment")} <strong>{program.department}</strong>
                </p>
              </div>
            </>
          ) : (
            <ProgramDrawerCoursesTab courses={program.courses} />
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
