"use client";

import React, { useEffect, useState } from "react";
import { Users, TrendingUp, ClipboardList, Video, Clock, ArrowUpRight, ArrowDownRight, Minus } from "lucide-react";
import { useTeacherAnalyticsStore, useTeacherLiveClassesStore, useTeacherUIStore } from "@/stores/teacher";
import { LiveClass } from "@/types/teacher";
import { useI18n } from "@/i18n";

type DeltaType = "positive" | "negative" | "stuck";

function deltaInfo(delta: number | null): { label: string; type: DeltaType } | null {
  if (delta === null) return null;
  const sign = delta > 0 ? "+" : "";
  const type: DeltaType = delta > 0 ? "positive" : delta < 0 ? "negative" : "stuck";
  return { label: `${sign}${delta}%`, type };
}

// Runs post-paint so wall-clock reads stay out of the render phase.
function computeNextSession(
  liveClasses: LiveClass[],
  hasAnalytics: boolean
): { kind: "none" } | { kind: "in"; hours: number; minutes: number } | { kind: "pending" } {
  if (!hasAnalytics) return { kind: "pending" };
  const upcoming = liveClasses
    .filter((c) => c.status === "Scheduled")
    .sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime())
    .find((c) => new Date(c.scheduledAt).getTime() > Date.now());
  if (!upcoming) return { kind: "none" };
  const diffMin = Math.max(0, Math.round((new Date(upcoming.scheduledAt).getTime() - Date.now()) / 60000));
  return { kind: "in", hours: Math.floor(diffMin / 60), minutes: diffMin % 60 };
}

export function TeacherKpiGrid() {
  const { analytics, fetchAnalytics } = useTeacherAnalyticsStore();
  const { liveClasses, fetchLiveClasses } = useTeacherLiveClassesStore();
  const isSimpleMode = useTeacherUIStore((s) => s.isSimpleMode);
  const { t, language } = useI18n();
  const [nextSessionLabel, setNextSessionLabel] = useState("");

  useEffect(() => {
    fetchAnalytics();
    fetchLiveClasses();
  }, [fetchAnalytics, fetchLiveClasses]);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const result = computeNextSession(liveClasses, !!analytics);
      setNextSessionLabel(() => {
        if (result.kind === "pending") return "";
        if (result.kind === "none") return t("dash.noUpcomingSessions");
        const h = result.hours;
        const m = result.minutes;
        return t("dash.nextIn", { h: h > 0 ? `${h}h ${m}m` : `${m}m` });
      });
    });
    return () => cancelAnimationFrame(id);
  }, [liveClasses, analytics, language, t]);

  const active = deltaInfo(analytics ? analytics.activeLearnersDelta : null);
  const completion = deltaInfo(analytics ? analytics.courseCompletionDelta : null);

  const pendingToday = analytics ? analytics.pendingReviewsToday : null;
  const pendingDelta =
    pendingToday === null
      ? ""
      : pendingToday > 0
      ? t("dash.submittedToday", { n: pendingToday })
      : t("dash.allCaughtUpToday");
  const pendingDeltaType: "urgent" | "neutral" =
    pendingToday === null || pendingToday > 0 ? "urgent" : "neutral";

  const cards = [
    {
      id: "active-learners",
      label: t("dash.activeLearners"),
      value: analytics ? analytics.activeLearners.toString() : "—",
      delta: !isSimpleMode && active ? t("dash.thisMonth", { v: active.label }) : "",
      deltaType: isSimpleMode ? undefined : active?.type,
      icon: <Users className="w-4 h-4 text-[#3E5C38]" />,
      iconBg: "bg-[#E3EBE1]",
    },
    {
      id: "course-completion",
      label: t("dash.courseCompletion"),
      value: analytics ? `${analytics.courseCompletion}%` : "—",
      delta: !isSimpleMode && completion ? t("dash.thisMonth", { v: completion.label }) : "",
      deltaType: isSimpleMode ? undefined : completion?.type,
      icon: <TrendingUp className="w-4 h-4 text-[#B58127]" />,
      iconBg: "bg-[#F8EFCF]",
    },
    {
      id: "pending-reviews",
      label: t("dash.pendingReviews"),
      value: analytics ? analytics.pendingReviews.toString() : "—",
      delta: pendingDelta,
      deltaType: pendingDeltaType,
      icon: <ClipboardList className="w-4 h-4 text-[#B58127]" />,
      iconBg: "bg-[#F8EFCF]",
    },
    {
      id: "live-classes",
      label: t("dash.liveClasses"),
      value: analytics ? String(analytics.activeCourses).padStart(2, "0") : "—",
      delta: nextSessionLabel,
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
