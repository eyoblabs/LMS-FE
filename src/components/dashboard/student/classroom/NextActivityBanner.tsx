"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/i18n";

interface NextActivityBannerProps {
  title: string;
  questionsCount: number;
  passingScore: string;
  attempts: number;
  quizId?: string;
}

export function NextActivityBanner({
  title,
  questionsCount,
  passingScore,
  attempts,
  quizId = "quiz-1",
}: NextActivityBannerProps) {
  const { t } = useI18n();

  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-[#ECEFE6] dark:bg-[#20271B] border border-[#DEE2D7] dark:border-[#2B3524] shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="space-y-1">
        <span className="text-[10px] font-bold tracking-wider uppercase text-[#737A6A] dark:text-[#9DA494]">
          {t("studentClassroom.nextActivity")}
        </span>
        <h3 className="text-base font-bold text-[#1B2117] dark:text-[#ECF0E7]">
          {title}
        </h3>
        <p className="text-xs text-[#6E7565] dark:text-[#A3AA9A]">
          {t("studentClassroom.nextActivityMeta", {
            questions: questionsCount,
            score: passingScore,
            attempts: attempts,
          })}
        </p>
      </div>

      <Link
        href={`/dashboard/assessments/${quizId}`}
        className="px-5 py-2.5 rounded-xl bg-[#283922] text-white hover:bg-[#344A2C] text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-xs shrink-0 sm:self-center"
      >
        <span>{t("studentCourseDetail.startQuiz")}</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    </div>
  );
}
