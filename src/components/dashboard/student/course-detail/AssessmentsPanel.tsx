"use client";

import React from "react";
import Link from "next/link";
import { ClipboardCheck, Clock, Target, HelpCircle } from "lucide-react";
import { formatStudentNumber, useI18n } from "@/i18n";
import { useCourseTabDataStore } from "@/stores/student/useStudentCourseViewStore";

export function AssessmentsPanel() {
  const { t, language } = useI18n();
  const { quizzes, isLoadingQuizzes } = useCourseTabDataStore();

  if (isLoadingQuizzes) {
    return (
      <div className="space-y-3" aria-busy="true">
        {Array.from({ length: 2 }).map((_, i) => (
          <div key={i} className="h-24 rounded-xl bg-[#F0EDE2] dark:bg-[#283121] animate-pulse" />
        ))}
      </div>
    );
  }

  if (!quizzes || quizzes.length === 0) {
    return (
      <div className="p-10 text-center space-y-2">
        <ClipboardCheck className="w-8 h-8 text-[#9EA695] mx-auto" />
        <h3 className="text-sm font-semibold text-[#1B2117] dark:text-[#EAEFE6]">
          {t("studentCourseDetail.assessmentsEmptyTitle")}
        </h3>
        <p className="text-xs text-[#7A8172] dark:text-[#8D9685]">
          {t("studentCourseDetail.assessmentsEmptyBody")}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {quizzes.map((quiz) => (
        <div
          key={quiz.id}
          className="p-5 rounded-2xl bg-white dark:bg-[#1C2218] border border-[#E7E5DB] dark:border-[#2C3425] shadow-2xs space-y-3"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1 min-w-0">
              <span className="text-[10px] font-bold tracking-wider uppercase text-[#737A6A] dark:text-[#9DA494]">
                {quiz.lessonTitle ?? t("studentCourseDetail.assessmentFallbackLabel")}
              </span>
              <h3 className="text-sm font-bold text-[#1B2117] dark:text-[#ECF0E7]">
                {quiz.title}
              </h3>
              {quiz.description && (
                <p className="text-xs text-[#6E7566] dark:text-[#A3AA9A] line-clamp-2">
                  {quiz.description}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-[10px] text-[#7A8172] dark:text-[#8D9685]">
            <span className="flex items-center gap-1">
              <HelpCircle className="w-3 h-3" />
              {t("studentCourseDetail.questionCount", {
                n: formatStudentNumber(quiz.questions?.length ?? 0, language),
              })}
            </span>
            {quiz.timeLimitMinutes != null && (
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {t("studentCommon.minutesShort", {
                  n: formatStudentNumber(quiz.timeLimitMinutes, language),
                })}
              </span>
            )}
            <span className="flex items-center gap-1">
              <Target className="w-3 h-3" />
              {t("studentCourseDetail.passingScore", {
                n: formatStudentNumber(quiz.passingScore, language),
              })}
            </span>
            <span>
              {t(
                quiz.maxAttempts === 1
                  ? "studentCourseDetail.maxAttemptsSingular"
                  : "studentCourseDetail.maxAttemptsPlural",
                { n: formatStudentNumber(quiz.maxAttempts, language) },
              )}
            </span>
          </div>

          <Link
            href={`/dashboard/assessments/${quiz.id}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#283922] text-white hover:bg-[#344A2C] text-xs font-semibold transition-colors shadow-xs"
          >
            <ClipboardCheck className="w-3.5 h-3.5" />
            {t("studentCourseDetail.startQuiz")}
          </Link>
        </div>
      ))}
    </div>
  );
}
