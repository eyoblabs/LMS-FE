"use client";

import React, { useEffect, useState } from "react";
import { useGemgamiAnalyticsStore } from "@/stores/gemgami/useGemgamiAnalyticsStore";
import { GemgamiTurnaroundChart } from "@/components/dashboard/gemgami/analytics/GemgamiTurnaroundChart";
import { GemgamiCategoryDistribution } from "@/components/dashboard/gemgami/analytics/GemgamiCategoryDistribution";
import { useI18n } from "@/i18n";
import { BarChart3, Clock, CheckCircle2, Inbox } from "lucide-react";

export default function GemgamiAnalyticsPage() {
  const { t } = useI18n();
  const [range, setRange] = useState("7d");
  const analytics = useGemgamiAnalyticsStore((s) => s.analytics);
  const isLoading = useGemgamiAnalyticsStore((s) => s.isLoadingAnalytics);
  const fetchAnalytics = useGemgamiAnalyticsStore((s) => s.fetchAnalytics);

  useEffect(() => {
    fetchAnalytics(range);
  }, [fetchAnalytics, range]);

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-[#FAF9F5] dark:bg-[#202B1E] border border-[#E8E6DC] dark:border-[#2A2F22] text-[#30402C] dark:text-[#D9A441]">
              <BarChart3 className="w-5 h-5" />
            </div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight text-[#292907] dark:text-[#ECE9DD]">
              {t("gemgamiAnalytics.pageTitle")}
            </h1>
          </div>
          <p className="text-xs text-[#77796E] dark:text-[#A8AB9D]">
            {t("gemgamiAnalytics.pageSubtitle")}
          </p>
        </div>

        {/* Range switcher */}
        <div className="flex items-center gap-1 p-1 rounded-xl bg-[#FAF9F5] dark:bg-[#202B1E] border border-[#E8E6DC] dark:border-[#2A2F22]">
          {["7d", "30d", "90d"].map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors ${
                range === r
                  ? "bg-[#30402C] text-white shadow-xs"
                  : "text-[#77796E] dark:text-[#A8AB9D] hover:bg-black/5"
              }`}
            >
              {r === "7d"
                ? t("gemgamiAnalytics.range7d")
                : r === "30d"
                ? t("gemgamiAnalytics.range30d")
                : t("gemgamiAnalytics.range90d")}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards Row */}
      {analytics && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
          <div className="p-4 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-2xs space-y-1">
            <div className="flex items-center justify-between text-[#30402C] dark:text-[#D9A441]">
              <span className="text-xs font-semibold text-[#77796E] dark:text-[#A8AB9D]">
                {t("gemgamiAnalytics.kpiTotalReviewed")}
              </span>
              <Inbox className="w-4 h-4" />
            </div>
            <p className="text-2xl font-bold font-bricolage text-[#292907] dark:text-[#ECE9DD]">
              {analytics.totalSubmissionsReviewed}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-2xs space-y-1">
            <div className="flex items-center justify-between text-blue-600 dark:text-blue-400">
              <span className="text-xs font-semibold text-[#77796E] dark:text-[#A8AB9D]">
                {t("gemgamiAnalytics.kpiAvgTurnaround")}
              </span>
              <Clock className="w-4 h-4" />
            </div>
            <p className="text-2xl font-bold font-bricolage text-[#292907] dark:text-[#ECE9DD]">
              {analytics.turnaroundAverageHours} hrs
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-2xs space-y-1">
            <div className="flex items-center justify-between text-emerald-600 dark:text-emerald-400">
              <span className="text-xs font-semibold text-[#77796E] dark:text-[#A8AB9D]">
                {t("gemgamiAnalytics.kpiClearanceRate")}
              </span>
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <p className="text-2xl font-bold font-bricolage text-[#292907] dark:text-[#ECE9DD]">
              {analytics.clearanceRatePercentage}%
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-2xs space-y-1">
            <div className="flex items-center justify-between text-amber-600 dark:text-amber-400">
              <span className="text-xs font-semibold text-[#77796E] dark:text-[#A8AB9D]">
                {t("gemgamiAnalytics.kpiActiveQueue")}
              </span>
              <Clock className="w-4 h-4" />
            </div>
            <p className="text-2xl font-bold font-bricolage text-[#292907] dark:text-[#ECE9DD]">
              {analytics.backlogAverageDays} days
            </p>
          </div>
        </div>
      )}

      {/* Charts Grid */}
      {isLoading || !analytics ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-pulse">
          <div className="lg:col-span-2 h-72 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22]" />
          <div className="h-72 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22]" />
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <GemgamiTurnaroundChart
              data={analytics.throughput}
              avgHours={analytics.turnaroundAverageHours}
              clearanceRate={analytics.clearanceRatePercentage}
            />
          </div>
          <div>
            <GemgamiCategoryDistribution categories={analytics.categories} />
          </div>
        </div>
      )}
    </div>
  );
}
