"use client";

import React, { useEffect } from "react";
import { useTeacherAnalyticsStore } from "@/stores/teacher";
import { TeacherView } from "@/data/data";

interface TeacherSubmissionsCardProps {
  onSelectView: (view: TeacherView) => void;
}

export function TeacherSubmissionsCard({ onSelectView }: TeacherSubmissionsCardProps) {
  const { analytics, fetchAnalytics } = useTeacherAnalyticsStore();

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
          REQUIRES YOUR INPUT
        </span>
        <h3 className="text-base font-bold font-bricolage text-[#292907] mt-1">
          {pending === null
            ? "Checking submissions…"
            : pending === 0
            ? "You're all caught up"
            : `${pending} submission${pending === 1 ? "" : "s"} waiting`}
        </h3>
        <p className="text-xs text-[#69725E] mt-1">
          {dueToday === null
            ? ""
            : dueToday > 0
            ? `${dueToday} review${dueToday === 1 ? " is" : "s are"} due today.`
            : "Nothing is due today."}
        </p>
      </div>
      <button
        type="button"
        className="btn btn-primary w-full py-2.5 bg-[#30402C] text-white font-bold text-xs rounded-lg hover:bg-[#42563A] text-center transition-colors"
        onClick={() => onSelectView("assignments")}
      >
        Start reviewing →
      </button>
    </div>
  );
}
