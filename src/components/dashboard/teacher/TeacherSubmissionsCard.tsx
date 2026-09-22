"use client";

import React, { useEffect } from "react";
import { useTeacherAnalyticsStore } from "@/stores/teacher";
import { useI18n } from "@/i18n";
import { TeacherView } from "@/data/data";

interface TeacherSubmissionsCardProps {
  onSelectView: (view: TeacherView) => void;
}

export function TeacherSubmissionsCard({ onSelectView }: TeacherSubmissionsCardProps) {
  const { analytics, fetchAnalytics } = useTeacherAnalyticsStore();
  const { t } = useI18n();

  useEffect(() => {
    if (!analytics) {
      fetchAnalytics();
    }
  }, [analytics, fetchAnalytics]);

  const pending = analytics ? analytics.pendingReviews : null;
  const dueToday = analytics ? analytics.pendingReviewsToday : null;

  return (
    <div className="card review-spotlight bg-[#EFF2E5] border border-[#D6DCBF] rounded-xl p-5 flex flex-col justify-between gap-4">
      <div>
        <span className="dash-eyebrow text-[10px] font-bold tracking-wider text-[#66705B] uppercase block">
          {t("dashboard.requiresYourInput")}
        </span>
        {pending === null ? (
          <div className="space-y-1.5 mt-2">
            <div className="h-5 w-48 rounded shimmer-medium" />
            <div className="h-3.5 w-32 rounded shimmer" />
          </div>
        ) : (
          <>
            <h3 className="text-base font-bold font-bricolage text-[#292907] mt-1">
              {pending === 0
                ? t("dash.allCaughtUp")
                : t("dash.submissionsWaiting", { n: pending, s: pending === 1 ? "" : "s" })}
            </h3>
            <p className="text-xs text-[#69725E] mt-1">
              {dueToday === null
                ? ""
                : dueToday > 0
                ? t("dash.reviewsDueToday", { n: dueToday, s: dueToday === 1 ? "" : "s" })
                : t("dash.nothingDueToday")}
            </p>
          </>
        )}
      </div>
      <button
        type="button"
        className="btn btn-primary w-full py-2.5 bg-[#30402C] text-white font-bold text-xs rounded-lg hover:bg-[#42563A] text-center transition-colors"
        onClick={() => onSelectView("assignments")}
      >
        {t("dash.startReviewing")} →
      </button>
    </div>
  );
}
