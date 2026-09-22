"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useI18n } from "@/i18n";
import { useStudentDashboardStore } from "@/stores/student/useStudentDashboardStore";

export function QuizNoticeCard() {
  const { t } = useI18n();
  const { data } = useStudentDashboardStore();

  if (!data) return null;

  const quiz = data.quizNotice;

  return (
    <div className="p-5 rounded-2xl bg-[#ECEEE6] dark:bg-[#20271B] border border-[#DFE2D7] dark:border-[#2C3524] shadow-2xs">
      <span className="text-[10px] font-bold tracking-wider uppercase text-[#737A6A] dark:text-[#9DA494]">
        {t("studentDashboard.upNext")}
      </span>

      {quiz ? (
        <>
          <h3 className="text-base font-bold text-[#1D2318] dark:text-[#ECF0E7] mt-1">
            {quiz.title}
          </h3>
          {quiz.courseTitle && (
            <p className="text-[11px] font-semibold text-[#6E7565] dark:text-[#A3AA9A] mt-0.5">
              {quiz.courseTitle}
            </p>
          )}
          <p className="text-xs text-[#6E7565] dark:text-[#A3AA9A] mt-1 leading-relaxed">
            {quiz.description}
          </p>

          <Link
            href="/dashboard/courses"
            className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#283922] text-white hover:bg-[#344A2C] text-xs font-semibold transition-colors shadow-xs"
          >
            <span>{t("studentDashboard.quizViewPath")}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </>
      ) : (
        <div className="mt-1">
          <h3 className="text-base font-bold text-[#1D2318] dark:text-[#ECF0E7]">
            {t("studentDashboard.quizEmptyTitle")}
          </h3>
          <p className="text-xs text-[#6E7565] dark:text-[#A3AA9A] mt-1 leading-relaxed">
            {t("studentDashboard.quizEmptyBody")}
          </p>
          <div className="mt-4 inline-flex items-center gap-2 text-[#3B5E2F] dark:text-[#A2D89F]">
            <CheckCircle2 className="w-4 h-4" />
            <span className="text-xs font-semibold">{t("studentDashboard.assignmentsEmptyBody")}</span>
          </div>
        </div>
      )}
    </div>
  );
}