"use client";

import React from "react";
import { BookOpen, Clock, CheckCircle2, AlertCircle, type LucideIcon } from "lucide-react";
import { useI18n } from "@/i18n";
import { useCourseTabDataStore } from "@/stores/student/useStudentCourseViewStore";

interface OverviewPanelProps {
  description: string;
  teacherName: string;
  courseType: string;
  isFree: boolean;
  lessonsCount: number;
  students: number;
  prerequisites: Array<{ id: string; title: string; completed: boolean | null }>;
}

export function OverviewPanel({
  description,
  teacherName,
  courseType,
  isFree,
  lessonsCount,
  students,
  prerequisites,
}: OverviewPanelProps) {
  const { t } = useI18n();
  const { isLoadingCourse } = useCourseTabDataStore();

  if (isLoadingCourse) {
    return (
      <div className="space-y-4" aria-busy="true">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-16 rounded-xl bg-[#F0EDE2] dark:bg-[#283121] animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Description */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#1C2218] border border-[#E7E5DB] dark:border-[#2C3425] shadow-2xs space-y-3">
        <h3 className="text-sm font-bold text-[#1B2117] dark:text-[#EAEFE6]">
          {t("studentCourseDetail.aboutCourse")}
        </h3>
        <p className="text-xs leading-relaxed text-[#6E7566] dark:text-[#A3AA9A]">
          {description || t("studentCourseDetail.noDescription")}
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={BookOpen} label={t("studentCourseDetail.statLessons")} value={lessonsCount} />
        <StatCard
          icon={Clock}
          label={t("studentCourseDetail.statType")}
          value={courseType?.replace(/_/g, " ") ?? t("studentCourseDetail.valueCourse")}
        />
        <StatCard
          icon={CheckCircle2}
          label={t("studentCourseDetail.statPrice")}
          value={isFree ? t("studentCourseDetail.valueFree") : t("studentCourseDetail.valuePaid")}
        />
        <StatCard icon={AlertCircle} label={t("studentCourseDetail.statStudents")} value={students} />
      </div>

      {/* Instructor */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#1C2218] border border-[#E7E5DB] dark:border-[#2C3425] shadow-2xs space-y-3">
        <h3 className="text-sm font-bold text-[#1B2117] dark:text-[#EAEFE6]">
          {t("studentCourseDetail.instructor")}
        </h3>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#41563B] dark:bg-[#2B3E26] flex items-center justify-center text-xs font-bold text-white shrink-0">
            {teacherName?.charAt(0) ?? "T"}
          </div>
          <span className="text-xs font-semibold text-[#1B2117] dark:text-[#ECF0E7]">
            {teacherName}
          </span>
        </div>
      </div>

      {/* Prerequisites */}
      {prerequisites.length > 0 && (
        <div className="p-5 rounded-2xl bg-white dark:bg-[#1C2218] border border-[#E7E5DB] dark:border-[#2C3425] shadow-2xs space-y-3">
          <h3 className="text-sm font-bold text-[#1B2117] dark:text-[#EAEFE6]">
            {t("studentCourseDetail.prerequisites")}
          </h3>
          <ul className="space-y-2">
            {prerequisites.map((p) => (
              <li
                key={p.id}
                className="flex items-center gap-2 text-xs text-[#6E7566] dark:text-[#A3AA9A]"
              >
                {p.completed === true ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#416834] dark:text-[#88C57C] shrink-0" />
                ) : (
                  <AlertCircle className="w-3.5 h-3.5 text-[#B5A642] dark:text-[#D9C85C] shrink-0" />
                )}
                <span>{p.title}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: number | string;
}) {
  return (
    <div className="p-4 rounded-xl bg-white dark:bg-[#1C2218] border border-[#E7E5DB] dark:border-[#2C3425] shadow-2xs space-y-1.5">
      <Icon className="w-4 h-4 text-[#7A8172] dark:text-[#9DA495]" />
      <span className="text-[10px] font-medium text-[#7A8172] dark:text-[#9DA495] block">
        {label}
      </span>
      <span className="text-sm font-bold text-[#1B2117] dark:text-[#ECF0E7] block capitalize">
        {value}
      </span>
    </div>
  );
}
