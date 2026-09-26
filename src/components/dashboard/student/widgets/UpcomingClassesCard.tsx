"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { useI18n, type TranslationKey } from "@/i18n";
import { useStudentDashboardStore } from "@/stores/student/useStudentDashboardStore";
import type { UpcomingClassBadge } from "@/types/student/dashboard";
import { cn } from "@/lib/utils";

const BADGE_CONFIG: Record<
  UpcomingClassBadge,
  { labelKey: TranslationKey; className: string }
> = {
  "LIVE NOW": {
    labelKey: "studentDashboard.badgeLiveNow",
    className: "bg-[#E2F0E0] text-[#2E5E2D] dark:bg-[#22301C] dark:text-[#A2D89F]",
  },
  "STARTING SOON": {
    labelKey: "studentDashboard.badgeStartingSoon",
    className: "bg-[#FCF2DB] text-[#916215] dark:bg-[#382E17] dark:text-[#E9BD65]",
  },
  UPCOMING: {
    labelKey: "studentDashboard.badgeUpcoming",
    className: "bg-[#ECEAE0] text-[#697060] dark:bg-[#2A3123] dark:text-[#A7AF9F]",
  },
};

export function UpcomingClassesCard() {
  const { t } = useI18n();
  const { data } = useStudentDashboardStore();

  if (!data) return null;

  const classes = data.upcomingClasses;

  if (classes.length === 0) {
    return (
      <div className="p-6 rounded-2xl bg-white dark:bg-[#1C2218] border border-[#E7E5DB] dark:border-[#2C3425] shadow-2xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-[10px] font-bold tracking-wider uppercase text-[#888F80] dark:text-[#9EA596]">
              {t("studentDashboard.scheduleEyebrow")}
            </span>
            <h2 className="text-lg font-bold text-[#1B2117] dark:text-[#EAEFE6] mt-0.5">
              {t("studentDashboard.classesTitle")}
            </h2>
          </div>
          <Link
            href="/dashboard/calendar"
            className="text-xs font-semibold text-[#485040] dark:text-[#C5CCBD] hover:text-[#1F251A] flex items-center gap-1 group"
          >
            <span>{t("studentDashboard.viewCalendar")}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <div className="p-6 rounded-xl bg-[#FAF9F5] dark:bg-[#20271B] border border-[#EFECE0] dark:border-[#2B3423] text-center">
          <div className="mx-auto w-12 h-12 rounded-2xl bg-[#EFECE2] dark:bg-[#283121] text-[#636C5C] dark:text-[#AAB2A2] flex items-center justify-center mb-3">
            <CalendarDays className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-bold text-[#1B2117] dark:text-[#ECF0E7]">
            {t("studentDashboard.classesEmpty")}
          </h3>
          <p className="text-xs text-[#737A6B] dark:text-[#A3AA9C] mt-1">
            {t("studentDashboard.classesEmptyBody")}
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
            {t("studentDashboard.scheduleEyebrow")}
          </span>
          <h2 className="text-lg font-bold text-[#1B2117] dark:text-[#EAEFE6] mt-0.5">
            {t("studentDashboard.classesTitle")}
          </h2>
        </div>
        <Link
          href="/dashboard/calendar"
          className="text-xs font-semibold text-[#485040] dark:text-[#C5CCBD] hover:text-[#1F251A] flex items-center gap-1 group"
        >
          <span>{t("studentDashboard.viewCalendar")}</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>

      <div className="space-y-3">
        {classes.map((c) => {
          const [time, period] = c.timeLabel.split(" ");
          const isJoinable = c.badge === "LIVE NOW" || c.badge === "STARTING SOON";
          const badge = BADGE_CONFIG[c.badge];

          return (
            <div
              key={c.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-[#FAF9F5] dark:bg-[#20271B] border border-[#EFECE0] dark:border-[#2B3423] transition-all"
            >
              <div className="flex items-start gap-4">
                {/* Time Box */}
                <div className="flex flex-col shrink-0 min-w-[70px]">
                  <span className="text-xl font-extrabold text-[#1B2117] dark:text-[#ECF0E7] leading-none">
                    {/* TODO(i18n): time — clock time baked by the API, should use formatStudentTime */}
                    {time}
                  </span>
                  <span className="text-[10px] font-semibold text-[#808778] dark:text-[#9DA495] mt-1 uppercase">
                    {/* TODO(i18n): period (AM/PM) and dateLabel — hand-formatted English baked by the API */}
                    {period} · {c.dateLabel}
                  </span>
                </div>

                {/* Class Details */}
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={cn("px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider", badge.className)}>
                      {t(badge.labelKey)}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-[#1B2117] dark:text-[#ECF0E7]">
                    {c.title}
                  </h3>
                  <p className="text-xs text-[#707768] dark:text-[#A2A99A]">
                    {c.instructor} · {c.courseTitle}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <Link
                href={`/dashboard/live-classes/${c.id}`}
                className={
                  isJoinable
                    ? "sm:self-center px-4 py-2 rounded-xl bg-[#283922] text-white hover:bg-[#344A2C] text-xs font-semibold flex items-center justify-center gap-1.5 shrink-0 transition-colors shadow-xs"
                    : "sm:self-center px-4 py-2 rounded-xl bg-white dark:bg-[#1E241B] border border-[#E5E3D8] dark:border-[#2F3628] text-[#1F251A] dark:text-[#ECF0E7] hover:bg-[#F4F2E9] text-xs font-semibold flex items-center justify-center gap-1.5 shrink-0 transition-colors shadow-2xs"
                }
              >
                <span>{isJoinable ? t("studentDashboard.joinClass") : t("studentDashboard.classDetails")}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}