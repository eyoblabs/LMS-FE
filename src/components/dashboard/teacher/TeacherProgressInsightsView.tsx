"use client";

import React, { useState, useEffect } from "react";
import { RefreshCw, Loader2, AlertTriangle, TrendingUp, Info } from "lucide-react";
import { TeacherModal } from "@/data/data";
import {
  useTeacherProgressStore,
  useTeacherCoursesStore,
} from "@/stores/teacher";
import { ModalPortal } from "@/components/ui/modal";
import { useI18n } from "@/i18n";

interface TeacherProgressInsightsViewProps {
  onOpenModal?: (modal: TeacherModal) => void;
}

export const TeacherProgressInsightsView = ({ onOpenModal }: TeacherProgressInsightsViewProps) => {
  const { t } = useI18n();
  const [activeFilter, setActiveFilter] = useState<"all" | "unresolved" | "resolved">("all");
  const [refreshOpen, setRefreshOpen] = useState(false);
  const [courseId, setCourseId] = useState("");

  const {
    insights,
    isLoading,
    isRefreshing,
    error,
    fetchInsights,
    refreshInsights,
  } = useTeacherProgressStore();
  const { courses, fetchCourses } = useTeacherCoursesStore();

  useEffect(() => {
    fetchInsights();
    fetchCourses();
  }, [fetchInsights, fetchCourses]);

  const severityStyles: Record<string, string> = {
    critical: "bg-[#F8E3E3] text-[#A33A2C]",
    warning: "bg-[#F6E9C6] text-[#916818]",
    info: "bg-[#E0ECD7] text-[#477337]",
  };

  const filtered = insights.filter((i) => {
    if (activeFilter === "unresolved") return !i.isResolved;
    if (activeFilter === "resolved") return i.isResolved;
    return true;
  });

  const unresolvedCount = insights.filter((i) => !i.isResolved).length;

  const handleRefresh = async () => {
    if (!courseId) return;
    const ok = await refreshInsights(courseId);
    if (ok) {
      setRefreshOpen(false);
      setCourseId("");
    }
  };

  return (
    <div className="content p-4 sm:p-6 space-y-6 animate-fadeIn">
      {/* HEADER */}
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#292907] tracking-tight">
            {t("progressInsights.title")}
          </h1>
          <p className="text-xs text-[#77796E] mt-1">
            {t("progressInsights.subtitle")}
          </p>
        </div>
        <button
          type="button"
          className="flex items-center gap-1.5 px-4 py-2.5 bg-[#30402C] text-white font-bold text-xs rounded-lg hover:bg-[#42563A] transition-colors cursor-pointer disabled:opacity-50"
          disabled={isRefreshing}
          onClick={() => setRefreshOpen(true)}
        >
          {isRefreshing ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <RefreshCw className="w-4 h-4" />
          )}
          {t("progressInsights.refreshCta")}
        </button>
      </section>

      {/* SUMMARY ROW */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
        <div className="bg-white border border-[#E8E6DC] rounded-xl p-4">
          <div className="text-[10px] font-bold tracking-wider text-[#77796E] uppercase">{t("progressInsights.totalFlags")}</div>
          <div className="text-2xl font-bold font-bricolage text-[#292907] mt-1">{insights.length}</div>
        </div>
        <div className="bg-white border border-[#E8E6DC] rounded-xl p-4">
          <div className="text-[10px] font-bold tracking-wider text-[#77796E] uppercase">{t("progressInsights.needsAttention")}</div>
          <div className="text-2xl font-bold font-bricolage text-[#916818] mt-1">{unresolvedCount}</div>
        </div>
        <div className="bg-white border border-[#E8E6DC] rounded-xl p-4">
          <div className="text-[10px] font-bold tracking-wider text-[#77796E] uppercase">{t("progressInsights.resolved")}</div>
          <div className="text-2xl font-bold font-bricolage text-[#477337] mt-1">
            {insights.length - unresolvedCount}
          </div>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 bg-[#F8E3E3] border border-[#F0C8C0] text-[#A33A2C] rounded-xl px-4 py-3 text-xs font-bold">
          <AlertTriangle className="w-4 h-4" />
          {error}
        </div>
      )}

      {/* FILTER TABS */}
      <div className="border-b border-[#E8E6DC] flex gap-6 text-xs font-semibold">
        {(() => {
          const tabLabels: Record<string, string> = {
            all: t("progressInsights.tabAll"),
            unresolved: t("progressInsights.tabUnresolved"),
            resolved: t("progressInsights.tabResolved"),
          };
          return (["all", "unresolved", "resolved"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              className={`pb-3 transition-colors cursor-pointer capitalize ${activeFilter === tab
                ? "border-b-2 border-[#30402C] text-[#292907] font-bold"
                : "text-[#77796E] hover:text-[#292907]"
                }`}
              onClick={() => setActiveFilter(tab)}
            >
              {tabLabels[tab]}
            </button>
          ));
        })()}
      </div>

      {isLoading && (
        <div className="flex justify-center items-center py-6">
          <div className="h-6 w-6 animate-spin rounded-full border-3 border-[#30402C] border-t-transparent"></div>
        </div>
      )}

      {/* INSIGHTS LIST */}
      <div className="space-y-3">
        {!isLoading && filtered.length === 0 && (
          <div className="py-12 text-center text-xs text-[#77796E] bg-white border border-dashed border-[#D8D8CC] rounded-xl">
            {t("progressInsights.emptyState")}
          </div>
        )}
        {filtered.map((insight) => (
          <div
            key={insight.id}
            className={`bg-white border rounded-xl p-4 sm:p-5 flex items-start gap-3.5 transition-all ${insight.isResolved ? "border-[#E8E6DC] opacity-70" : "border-[#E8E6DC] hover:border-[#D6DCBF]"
              }`}
          >
            <div
              className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${insight.isResolved ? "bg-[#E0ECD7] text-[#477337]" : "bg-[#F6E9C6] text-[#916818]"
                }`}
            >
              {insight.severity === "critical" ? (
                <AlertTriangle className="w-4 h-4" />
              ) : insight.severity === "warning" ? (
                <TrendingUp className="w-4 h-4" />
              ) : (
                <Info className="w-4 h-4" />
              )}
            </div>
            <div className="flex-1 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-xs font-bold font-bricolage text-[#292907]">
                  {insight.studentName || t("progressInsights.fallbackStudent")}
                  {insight.courseTitle ? <span className="text-[#77796E] font-medium"> · {insight.courseTitle}</span> : null}
                </h3>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold capitalize ${severityStyles[insight.severity || "info"] || severityStyles.info
                    }`}
                >
                  {insight.severity || "info"}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#EBEAE4] text-[#6C6C64] text-[10px] font-bold capitalize">
                  {insight.category}
                </span>
              </div>
              <p className="text-xs text-[#4A4C40] leading-relaxed">{insight.summary}</p>
              {insight.recommendation && (
                <p className="text-[11px] text-[#5F8744] font-medium leading-relaxed">
                  {t("progressInsights.suggestedLabel")}{insight.recommendation}
                </p>
              )}
              <span
                className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${insight.isResolved ? "bg-[#E0ECD7] text-[#477337]" : "bg-[#F6E9C6] text-[#916818]"
                  }`}
              >
                {insight.isResolved ? t("progressInsights.statusResolved") : t("progressInsights.statusNeedsAttention")}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* REFRESH MODAL */}
      {refreshOpen && (
        <ModalPortal onClose={() => setRefreshOpen(false)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="text-[10px] font-bold tracking-wider text-[#66705B] uppercase block">
                  {t("progressInsights.modalEyebrow")}
                </span>
                <h2 className="text-lg font-bold font-bricolage text-[#292907]">{t("progressInsights.modalHeading")}</h2>
              </div>
              <button
                type="button"
                className="text-gray-400 hover:text-gray-600"
                onClick={() => setRefreshOpen(false)}
              >
                ✕
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#38452E] mb-1.5">{t("progressInsights.courseLabel")}</label>
                <select
                  value={courseId}
                  onChange={(e) => setCourseId(e.target.value)}
                  className="w-full px-3 py-2.5 border border-[#E8E6DC] rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#5F8744]"
                >
                  <option value="">{t("progressInsights.selectCoursePlaceholder")}</option>
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>{c.title}</option>
                  ))}
                </select>
              </div>
              <p className="text-[10px] text-[#A1A397]">
                {t("progressInsights.modalFooterText")}
              </p>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  className="px-4 py-2 border border-[#D8D8CC] rounded-lg text-xs font-bold text-[#38452E] hover:bg-gray-50 transition-colors"
                  onClick={() => setRefreshOpen(false)}
                >
                  {t("progressInsights.cancel")}
                </button>
                <button
                  type="button"
                  className="px-4 py-2 bg-[#30402C] text-white rounded-lg text-xs font-bold hover:bg-[#42563A] transition-colors disabled:opacity-50"
                  disabled={isRefreshing || !courseId}
                  onClick={handleRefresh}
                >
                  {isRefreshing && <Loader2 className="w-3.5 h-3.5 inline animate-spin mr-1" />}
                  {t("progressInsights.refreshButton")}
                </button>
              </div>
            </div>
          </div>
        </ModalPortal>
      )}
    </div>
  );
}
