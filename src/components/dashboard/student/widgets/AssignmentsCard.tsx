"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { FileText, ArrowRight, Check } from "lucide-react";
import { useI18n } from "@/i18n";
import { useStudentDashboardStore } from "@/stores/student/useStudentDashboardStore";

const DATE_FORMAT = new Intl.DateTimeFormat(undefined, {
  day: "numeric",
  month: "short",
});

export function AssignmentsCard() {
  const { t } = useI18n();
  const { data } = useStudentDashboardStore();

  const items = useMemo(() => data?.assignments ?? [], [data]);
  const assignments = useMemo(
    () =>
      items.map((a) => {
        const dueDate = a.dueDate ? new Date(a.dueDate) : null;
        const dateLabel = dueDate && !Number.isNaN(dueDate.getTime()) ? DATE_FORMAT.format(dueDate) : "";
        return { ...a, dateLabel };
      }),
    [items],
  );

  if (!data) return null;

  if (assignments.length === 0) {
    return (
      <div className="p-6 rounded-2xl bg-white dark:bg-[#1C2218] border border-[#E7E5DB] dark:border-[#2C3425] shadow-2xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-[10px] font-bold tracking-wider uppercase text-[#888F80] dark:text-[#9EA596]">
              {t("studentDashboard.assignmentsEyebrow")}
            </span>
            <h2 className="text-lg font-bold text-[#1B2117] dark:text-[#EAEFE6] mt-0.5">
              {t("studentDashboard.assignmentsTitle")}
            </h2>
          </div>
          <Link
            href="/dashboard/assignments"
            className="text-xs font-semibold text-[#485040] dark:text-[#C5CCBD] hover:text-[#1F251A] flex items-center gap-1 group"
          >
            <span>{t("studentDashboard.viewAll")}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <div className="p-6 rounded-xl bg-[#FAF9F5] dark:bg-[#20271B] border border-[#EFECE0] dark:border-[#2B3423] text-center">
          <div className="mx-auto w-12 h-12 rounded-2xl bg-[#EFECE2] dark:bg-[#283121] text-[#636C5C] dark:text-[#AAB2A2] flex items-center justify-center mb-3">
            <Check className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-bold text-[#1B2117] dark:text-[#ECF0E7]">
            {t("studentDashboard.assignmentsEmpty")}
          </h3>
          <p className="text-xs text-[#737A6B] dark:text-[#A3AA9C] mt-1">
            {t("studentDashboard.assignmentsEmptyBody")}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-[#1C2218] border border-[#E7E5DB] dark:border-[#2C3425] shadow-2xs">
      <div className="flex items-center justify-between mb-4">
        <div>
          <span className="text-[10px] font-bold tracking-wider uppercase text-[#888F80] dark:text-[#9EA596]">
            {t("studentDashboard.assignmentsEyebrow")}
          </span>
          <h2 className="text-lg font-bold text-[#1B2117] dark:text-[#EAEFE6] mt-0.5">
            {t("studentDashboard.assignmentsTitle")}
          </h2>
        </div>
        <Link
          href="/dashboard/assignments"
          className="text-xs font-semibold text-[#485040] dark:text-[#C5CCBD] hover:text-[#1F251A] flex items-center gap-1 group"
        >
          <span>{t("studentDashboard.viewAll")}</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>

      <div className="space-y-3">
        {assignments.map((assignment) => (
          <div
            key={assignment.id}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-[#FAF9F5] dark:bg-[#20271B] border border-[#EFECE0] dark:border-[#2B3423]"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#EFECE2] dark:bg-[#283121] text-[#636C5C] dark:text-[#AAB2A2] flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5" />
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#1B2117] dark:text-[#ECF0E7]">
                  {assignment.title}
                </h3>
                <p className="text-xs text-[#737A6B] dark:text-[#A3AA9C] mt-0.5">
                  {assignment.courseTitle}
                  {assignment.dateLabel
                    ? ` · ${t(
                        assignment.isOverdue
                          ? "studentDashboard.assignmentOverdueLabel"
                          : "studentDashboard.assignmentDueLabel",
                        { date: assignment.dateLabel },
                      )}`
                    : ""}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:self-center">
              {assignment.isOverdue && (
                <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-[#FCECE9] text-[#A64636] dark:bg-[#38201D] dark:text-[#EAA499]">
                  {t("studentDashboard.assignmentStatusOverdue")}
                </span>
              )}

              <Link
                href={`/dashboard/assignments/${assignment.id}`}
                className="px-4 py-1.5 rounded-xl bg-white dark:bg-[#1E241B] border border-[#E5E3D8] dark:border-[#2F3628] text-[#1F251A] dark:text-[#ECF0E7] hover:bg-[#F4F2E9] text-xs font-semibold flex items-center justify-center transition-colors shadow-2xs"
              >
                {t("studentDashboard.open")}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}