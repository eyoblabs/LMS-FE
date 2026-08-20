"use client";

import React, { useEffect } from "react";
import { Users, TrendingUp, ClipboardList, Video, Clock, ArrowUpRight, ArrowDownRight, Minus } from "lucide-react";
import { useTeacherAnalyticsStore } from "@/stores/teacher";

type DeltaType = "positive" | "negative" | "stuck";

function deltaInfo(delta: number | null, fallback: string): { label: string; type: DeltaType } {
  if (delta === null) return { label: fallback, type: "positive" };
  const sign = delta > 0 ? "+" : "";
  const type: DeltaType = delta > 0 ? "positive" : delta < 0 ? "negative" : "stuck";
  return { label: `${sign}${delta}%`, type };
}

export function TeacherKpiGrid() {
  const { analytics, fetchAnalytics } = useTeacherAnalyticsStore();

  useEffect(() => {
    fetchAnalytics();
  }, [fetchAnalytics]);

  const active = deltaInfo(analytics ? analytics.activeLearnersDelta : null, "8.2%");
  const completion = deltaInfo(analytics ? analytics.courseCompletionDelta : null, "3.1%");

  const pendingToday = analytics ? analytics.pendingReviewsToday : null;
  const pendingDelta = pendingToday === null ? "4 due today" : `${pendingToday} submitted today`;
  const pendingDeltaType: "urgent" | "neutral" =
    pendingToday === null || pendingToday > 0 ? "urgent" : "neutral";

  const cards = [
    {
      id: "active-learners",
      label: "Active learners",
      value: analytics ? analytics.activeLearners.toString() : "661",
      delta: `${active.label} this month`,
      deltaType: active.type,
      icon: <Users className="w-4 h-4 text-[#3E5C38]" />,
      iconBg: "bg-[#E3EBE1]",
    },
    {
      id: "course-completion",
      label: "Course completion",
      value: analytics ? `${analytics.courseCompletion}%` : "74%",
      delta: `${completion.label} this month`,
      deltaType: completion.type,
      icon: <TrendingUp className="w-4 h-4 text-[#B58127]" />,
      iconBg: "bg-[#F8EFCF]",
    },
    {
      id: "pending-reviews",
      label: "Pending reviews",
      value: analytics ? analytics.pendingReviews.toString() : "12",
      delta: pendingDelta,
      deltaType: pendingDeltaType,
      icon: <ClipboardList className="w-4 h-4 text-[#B58127]" />,
      iconBg: "bg-[#F8EFCF]",
    },
    {
      id: "live-classes",
      label: "Live classes",
      value: analytics ? String(analytics.activeCourses).padStart(2, "0") : "03",
      delta: "Next in 2h 15m",
      deltaType: "neutral" as const,
      icon: <Video className="w-4 h-4 text-[#3E5C38]" />,
      iconBg: "bg-[#E3EBE1]",
    },
  ];

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {cards.map((card) => (
        <div
          key={card.id}
          className="bg-white border border-[#E8E6DC] rounded-2xl p-5 flex flex-col justify-between hover:border-[#D6DCBF] transition-all shadow-none"
        >
          {/* TOP ROW: LABEL + ICON */}
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs font-semibold text-[#6A7365]">{card.label}</span>
            <div className={`w-9 h-9 rounded-xl ${card.iconBg} flex items-center justify-center shrink-0`}>
              {card.icon}
            </div>
          </div>

          {/* MIDDLE: BIG VALUE */}
          <div className="text-3xl font-bold font-bricolage text-[#1E271B] mb-2 tracking-tight">
            {card.value}
          </div>

          {/* BOTTOM: DELTA FOOTER */}
          <div className="text-xs font-semibold flex items-center gap-1">
            {card.deltaType === "positive" && (
              <span className="text-[#3B6B30] flex items-center gap-0.5">
                <ArrowUpRight className="w-3.5 h-3.5" />
                {card.delta}
              </span>
            )}
            {card.deltaType === "negative" && (
              <span className="text-[#A03527] flex items-center gap-0.5">
                <ArrowDownRight className="w-3.5 h-3.5" />
                {card.delta}
              </span>
            )}
            {card.deltaType === "stuck" && (
              <span className="text-[#6A7365] flex items-center gap-0.5">
                <Minus className="w-3.5 h-3.5" />
                {card.delta}
              </span>
            )}
            {card.deltaType === "urgent" && (
              <span className="text-[#A03527] flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {card.delta}
              </span>
            )}
            {card.deltaType === "neutral" && (
              <span className="text-[#6A7365]">
                {card.delta}
              </span>
            )}
          </div>
        </div>
      ))}
    </section>
  );
}
