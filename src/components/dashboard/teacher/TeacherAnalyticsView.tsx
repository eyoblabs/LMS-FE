"use client";

import { useEffect, type ReactNode } from "react";
import { BookOpen, Users, Star, Wallet, BarChart3, type LucideIcon } from "lucide-react";
import { teacherAnalyticsKpis as fallbackKpis, teacherEngagementData, teacherCourseCompletion } from "@/data/data";
import { useTeacherAnalyticsStore, useTeacherUIStore } from "@/stores/teacher";
import { useI18n } from "@/i18n";
import { EngagementBarChart, DropoffHorizontalBar, CompletionBars } from "./TeacherAnalyticsCharts";

const parseDropoff = (d: string) => Number.parseFloat(d) || 0;

const growthLabel = (n: number | null, suffix: string) => {
  if (n === null) return "—";
  if (n === 0) return "Stable";
  return `${n > 0 ? "+" : ""}${n}${suffix}`;
};

const Panel = ({ title, subtitle, action, children, className = "" }: { title: string; subtitle: string; action?: ReactNode; children: ReactNode; className?: string }) => (
  <article className={`card bg-white border border-[#E8E6DC] rounded-xl p-6 ${className}`}>
    <div className="flex justify-between items-start mb-6">
      <div>
        <h3 className="font-bold text-base font-bricolage text-[#292907]">{title}</h3>
        <p className="text-xs text-[#737669] mt-0.5">{subtitle}</p>
      </div>
      {action}
    </div>
    {children}
  </article>
);

const KpiCard = ({ kpi }: { kpi: { label: string; value: string; delta: string; positive: boolean; icon: LucideIcon; iconBg: string; iconColor: string } }) => {
  const Icon = kpi.icon;
  return (
    <div className="card bg-white border border-[#E8E6DC] rounded-xl p-5">
      <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-4" style={{ background: kpi.iconBg, color: kpi.iconColor }}>
        <Icon className="w-4 h-4" />
      </div>
      <span className="text-xs text-[#737669] font-medium block">{kpi.label}</span>
      <div className="text-2xl font-bold font-bricolage text-[#292907] my-1">{kpi.value}</div>
      <div className="text-xs font-bold text-[#477337]">{kpi.positive ? "↗" : "↘"} {kpi.delta}</div>
    </div>
  );
};

export const TeacherAnalyticsView = () => {
  const { t } = useI18n();
  const { analytics, isLoading, fetchAnalytics } = useTeacherAnalyticsStore();
  const { setView } = useTeacherUIStore();

  useEffect(() => {
    fetchAnalytics();
  }, [fetchAnalytics]);

  const engagementData = analytics?.engagementByWeek?.length
    ? analytics.engagementByWeek
    : teacherEngagementData.map((v, i) => ({ label: `W${i + 1}`, value: v }));

  const completionData = analytics?.courseCompletionBreakdown?.length
    ? analytics.courseCompletionBreakdown
    : teacherCourseCompletion;

  const dropoffData = analytics?.lessonDropoff?.length
    ? analytics.lessonDropoff.map((d) => ({ lesson: d.lesson, value: parseDropoff(d.dropoff) }))
    : [];

  const kpis = analytics
    ? [
        { label: t("analytics.kpiActiveCourses"), value: analytics.activeCourses.toString(), delta: growthLabel(analytics.activeCoursesDelta, " this mo."), positive: (analytics.activeCoursesDelta ?? 0) >= 0, icon: BookOpen, iconBg: "#EEF1E5", iconColor: "#477337" },
        { label: t("analytics.kpiTotalStudents"), value: analytics.totalStudents.toString(), delta: growthLabel(analytics.totalStudentsDelta, "% growth"), positive: (analytics.totalStudentsDelta ?? 0) >= 0, icon: Users, iconBg: "#F6E9C6", iconColor: "#916818" },
        { label: t("analytics.kpiAvgRating"), value: `${analytics.averageRating} / 5`, delta: growthLabel(analytics.averageRatingDelta, ""), positive: (analytics.averageRatingDelta ?? 0) >= 0, icon: Star, iconBg: "#E3E7F4", iconColor: "#2F4A96" },
        { label: t("analytics.kpiRevenue"), value: `${analytics.totalRevenue.toLocaleString()} ETB`, delta: growthLabel(analytics.revenueDelta, "%"), positive: (analytics.revenueDelta ?? 0) >= 0, icon: Wallet, iconBg: "#EBEAE4", iconColor: "#6C6C64" },
      ]
    : fallbackKpis.map((k) => ({ ...k, positive: true, icon: BarChart3 }));

  return (
    <div className="content p-6">
      <section className="flex justify-between items-end mb-6 pb-6 border-b border-[#E8E6DC]">
        <div>
          <span className="dash-eyebrow text-xs font-bold text-[#66705B] uppercase block">{t("analytics.eyebrow")}</span>
          <h1 className="text-3xl font-bold font-bricolage text-[#292907] tracking-tight">{t("analytics.title")}</h1>
          <p className="text-xs text-[#737669] mt-1.5">{t("analytics.subtitle")}</p>
        </div>
      </section>

      {isLoading ? (
        <div className="space-y-6" role="status" aria-label="Loading analytics">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white dark:bg-[#1C2218] border border-[#E8E6DC] dark:border-[#2A3624] rounded-xl p-5 space-y-3 shadow-2xs">
                <div className="h-4 w-24 rounded shimmer" />
                <div className="h-8 w-16 rounded shimmer-strong" />
                <div className="h-3 w-28 rounded shimmer" />
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white dark:bg-[#1C2218] border border-[#E8E6DC] dark:border-[#2A3624] rounded-xl p-6 space-y-4 shadow-2xs">
              <div className="h-5 w-48 rounded shimmer-medium" />
              <div className="h-52 w-full rounded-lg shimmer" />
            </div>
            <div className="bg-white dark:bg-[#1C2218] border border-[#E8E6DC] dark:border-[#2A3624] rounded-xl p-6 space-y-4 shadow-2xs">
              <div className="h-5 w-36 rounded shimmer-medium" />
              <div className="space-y-3 pt-2">
                <div className="h-4 w-full rounded shimmer" />
                <div className="h-4 w-full rounded shimmer" />
                <div className="h-4 w-full rounded shimmer" />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {kpis.map((kpi, idx) => <KpiCard kpi={kpi} key={idx} />)}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <Panel className="lg:col-span-2" title={t("analytics.engagementTitle")} subtitle={t("analytics.engagementSubtitle")} action={<span className="text-[10px] font-bold text-[#657A4F] bg-[#E9EEE1] px-2.5 py-1 rounded-full uppercase">{t("analytics.last7Weeks")}</span>}>
              <div className="h-52 w-full pt-2"><EngagementBarChart data={engagementData} /></div>
            </Panel>
            <Panel title={t("analytics.completionTitle")} subtitle={t("analytics.completionSubtitle")}>
              <CompletionBars data={completionData} />
            </Panel>
          </div>

          <Panel title={t("analytics.dropoffTitle")} subtitle={t("analytics.dropoffSubtitle")} action={
            <button type="button" className="text-xs font-bold text-[#52683B] hover:underline cursor-pointer" onClick={() => setView("reports")}>{t("analytics.viewReport")}</button>
          }>
            {dropoffData.length === 0 ? (
              <p className="text-xs text-[#737669] py-4">{t("analytics.dropoffEmpty")}</p>
            ) : (
              <div className="h-56 w-full"><DropoffHorizontalBar data={dropoffData} /></div>
            )}
          </Panel>
        </>
      )}
    </div>
  );
};
