"use client";

import { useEffect } from "react";
import { BarChart3 } from "lucide-react";
import {
  teacherAnalyticsKpis as fallbackKpis,
  teacherEngagementData,
  teacherCourseCompletion,
  teacherLessonDropoff,
} from "@/data/data";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { ChartContainer, ChartConfig } from "@/components/ui/chart";
import { useTeacherAnalyticsStore } from "@/stores/teacher";
import { useTeacherUIStore } from "@/stores/teacher";
import { useI18n } from "@/i18n";

const engagementChartConfig: ChartConfig = {
  engagement: {
    label: "Engagement",
    color: "#D9A441",
  },
};

const engagementChartData = teacherEngagementData.map((val, idx) => ({
  week: `W${idx + 1}`,
  engagement: val,
}));

export const TeacherAnalyticsView = () => {
  const { t } = useI18n();
  const { analytics, isLoading, fetchAnalytics } = useTeacherAnalyticsStore();
  const { setView } = useTeacherUIStore();

  useEffect(() => {
    fetchAnalytics();
  }, [fetchAnalytics]);

  const kpisToDisplay = analytics
    ? [
      { label: t("analytics.kpiActiveCourses"), value: analytics.activeCourses.toString(), delta: t("analytics.kpiActiveCoursesDelta"), iconBg: "#EEF1E5", iconColor: "#477337" },
      { label: t("analytics.kpiTotalStudents"), value: analytics.totalStudents.toString(), delta: t("analytics.kpiTotalStudentsDelta"), iconBg: "#F6E9C6", iconColor: "#916818" },
      { label: t("analytics.kpiAvgRating"), value: `${analytics.averageRating} / 5`, delta: t("analytics.kpiAvgRatingDelta"), iconBg: "#E3E7F4", iconColor: "#2F4A96" },
      { label: t("analytics.kpiRevenue"), value: `${analytics.totalRevenue}`, delta: t("analytics.kpiRevenueDelta"), iconBg: "#EBEAE4", iconColor: "#6C6C64" },
    ]
    : fallbackKpis;

  return (
    <div className="content p-6">
      {/* HEADER */}
      <section className="analytics-head flex justify-between items-end mb-6 pb-6 border-b border-[#E8E6DC]">
        <div>
          <span className="dash-eyebrow text-xs font-bold text-[#66705B] uppercase block">
            {t("analytics.eyebrow")}
          </span>
          <h1 className="text-3xl font-bold font-bricolage text-[#292907] tracking-tight">{t("analytics.title")}</h1>
          <p className="text-xs text-[#737669] mt-1.5">
            {t("analytics.subtitle")}
          </p>
        </div>
        <button
          type="button"
          className="analytics-filter px-3 py-2 border border-[#D8D8CC] rounded-lg bg-white text-xs font-bold text-[#40572D] flex items-center gap-2 hover:bg-gray-50"
        >
          {t("analytics.filterAllCourses")} <span>⌄</span>
        </button>
      </section>

      {isLoading && (
        <div className="flex justify-center items-center py-6">
          <div className="h-6 w-6 animate-spin rounded-full border-3 border-[#30402C] border-t-transparent"></div>
        </div>
      )}

      {/* 4 KPI STAT CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {kpisToDisplay.map((kpi, idx) => (
          <div className="card kpi bg-white border border-[#E8E6DC] rounded-xl p-5" key={idx}>
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center mb-4"
              style={{ background: kpi.iconBg, color: kpi.iconColor }}
            >
              <BarChart3 className="w-4 h-4" />
            </div>
            <span className="text-xs text-[#737669] font-medium block">{kpi.label}</span>
            <div className="text-2xl font-bold font-bricolage text-[#292907] my-1">{kpi.value}</div>
            <div className="text-xs font-bold text-[#477337]">↗ {kpi.delta}</div>
          </div>
        ))}
      </div>

      {/* WORKBENCH CHARTS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* ENGAGEMENT BAR CHART */}
        <article className="card bg-white border border-[#E8E6DC] rounded-xl p-6 lg:col-span-2">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="font-bold text-base font-bricolage text-[#292907]">
                {t("analytics.engagementTitle")}
              </h3>
              <p className="text-xs text-[#737669] mt-0.5">
                {t("analytics.engagementSubtitle")}
              </p>
            </div>
            <span className="text-[10px] font-bold text-[#657A4F] bg-[#E9EEE1] px-2.5 py-1 rounded-full uppercase">
              {t("analytics.last7Weeks")}
            </span>
          </div>
          <div className="h-52 w-full pt-2">
            <ChartContainer config={engagementChartConfig} className="h-full w-full">
              <BarChart data={engagementChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="week" tickLine={false} axisLine={false} fontSize={11} stroke="#77796E" />
                <YAxis hide domain={[0, 100]} />
                <Tooltip cursor={{ fill: "#F5F6EE" }} />
                <Bar dataKey="engagement" fill="#D9A441" radius={[4, 4, 0, 0]} maxBarSize={40} />
              </BarChart>
            </ChartContainer>
          </div>
        </article>

        {/* COMPLETION BY COURSE */}
        <article className="card bg-white border border-[#E8E6DC] rounded-xl p-6">
          <div className="mb-6">
            <h3 className="font-bold text-base font-bricolage text-[#292907]">
              {t("analytics.completionTitle")}
            </h3>
            <p className="text-xs text-[#737669] mt-0.5">{t("analytics.completionSubtitle")}</p>
          </div>
          <div className="space-y-4">
            {teacherCourseCompletion.map((c, idx) => (
              <div className="course-rank border-b border-[#EFEEE7] pb-3" key={idx}>
                <div className="flex justify-between text-xs font-bold text-[#292907] mb-1">
                  <span>{c.name}</span>
                  <span>{c.value}%</span>
                </div>
                <div className="w-full h-2 bg-[#E8EADC] rounded-full overflow-hidden">
                  <div className="h-full bg-brand-gold" style={{ width: `${c.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </article>
      </div>

      {/* LESSON DROPOFF CARD */}
      <article className="card bg-white border border-[#E8E6DC] rounded-xl p-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="font-bold text-base font-bricolage text-[#292907]">
              {t("analytics.dropoffTitle")}
            </h3>
            <p className="text-xs text-[#737669] mt-0.5">
              {t("analytics.dropoffSubtitle")}
            </p>
          </div>
          <button
            type="button"
            className="text-xs font-bold text-[#52683B] hover:underline cursor-pointer"
            onClick={() => setView("reports")}
          >
            {t("analytics.viewReport")}
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {teacherLessonDropoff.map(({ dropoff, lesson }, idx) => (
            <div className="p-3 border border-[#E8E6DC] rounded-lg bg-[#FBFBF5]" key={idx}>
              <b className="font-bricolage text-base font-bold text-[#BF6A50] block">
                {dropoff}
              </b>
              <span className="text-[10px] text-[#737669] block mt-1">{lesson}</span>
            </div>
          ))}
        </div>
      </article>
    </div>
  );
}
