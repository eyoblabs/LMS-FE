"use client";

import React, { useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { useAdminAnalyticsStore } from "@/stores/admin/useAdminAnalyticsStore";
import { useI18n, formatCompactAmount, type TranslationKey } from "@/i18n";

/** Period ids stay stable so the chart filter never depends on translated text. */
const PERIODS = ["6m", "12m", "ytd"] as const;
type RevenuePeriod = (typeof PERIODS)[number];

const PERIOD_KEY: Record<RevenuePeriod, TranslationKey> = {
  "6m": "adminDashboard.period6Months",
  "12m": "adminDashboard.period12Months",
  ytd: "adminDashboard.periodYearToDate",
};

export function AdminRevenueChartCard() {
  const { t, language } = useI18n();
  const { data } = useAdminAnalyticsStore();
  const [period, setPeriod] = useState<RevenuePeriod>("6m");

  const chartConfig: ChartConfig = {
    amount: { label: t("adminDashboard.chartRevenueLabel"), color: "#4E6E48" },
  };

  const points = useMemo(() => data?.revenueByMonth ?? [], [data]);
  const currentYear = points.length ? (points[points.length - 1].month.split(" ")[1] ?? "") : "";

  const visible = useMemo(() => {
    if (!points.length) return [];
    if (period === "12m") return points;
    if (period === "ytd") return points.filter((p) => p.month.endsWith(` ${currentYear}`));
    return points.slice(-6);
  }, [points, period, currentYear]);

  const total = data?.totalRevenue ?? 0;

  return (
    <div className="bg-white dark:bg-[#182015] rounded-2xl p-6 border border-[#EBE8DC] dark:border-[#283522] shadow-xs flex flex-col justify-between transition-colors">
      <div className="flex items-start justify-between mb-20">
        <div>
          <span className="text-[10px] font-bold tracking-wider text-[#7B8573] dark:text-[#A4AC9B] uppercase font-manrope">
            {t("adminDashboard.revenueOverview")}
          </span>
          <div className="flex items-baseline gap-2 mt-1">
            <h3 className="text-xl font-bold font-bricolage text-[#1E281C] dark:text-[#F3F5EE]">
              ETB {formatCompactAmount(total, language)}
            </h3>
            <span className="text-xs font-semibold text-[#3E6B39] dark:text-[#7EB574] font-manrope">
              {data && data.revenueDelta >= 0 ? "+" : ""}
              {data?.revenueDelta ?? 0}%
            </span>
          </div>
        </div>

        <div className="relative">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value as RevenuePeriod)}
            aria-label={t("adminDashboard.revenueOverview")}
            className="appearance-none bg-white dark:bg-[#222B1E] border border-[#E0DED4] dark:border-[#333E2B] rounded-lg px-3 py-1.5 pr-8 text-xs font-medium text-[#292907] dark:text-[#ECE9DD] cursor-pointer hover:bg-black/5 dark:hover:bg-white/5 transition-colors focus:outline-none focus:ring-1 focus:ring-[#304831]"
          >
            {PERIODS.map((p) => (
              <option key={p} value={p}>
                {t(PERIOD_KEY[p])}
              </option>
            ))}
          </select>
          <ChevronDown className="w-3.5 h-3.5 absolute right-2.5 top-1/2 -translate-y-1/2 text-[#7A8272] dark:text-[#A4AC9B] pointer-events-none" />
        </div>
      </div>

      <div className="h-44">
        {visible.length ? (
          <ChartContainer config={chartConfig} className="h-full w-full">
            <BarChart data={visible} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis dataKey="shortMonth" tickLine={false} axisLine={false} fontSize={11} stroke="#77796E" />
              <YAxis hide domain={[0, (max: number) => max * 1.2]} />
              <ChartTooltip
                cursor={{ fill: "rgba(128, 128, 128, 0.08)" }}
                content={
                  <ChartTooltipContent
                    formatter={(value) => `ETB ${formatCompactAmount(Number(value), language)}`}
                  />
                }
              />
              <Bar dataKey="amount" fill="#4E6E48" radius={[4, 4, 0, 0]} maxBarSize={34} />
            </BarChart>
          </ChartContainer>
        ) : (
          <div className="h-full flex items-center justify-center text-xs text-[#8A9184] dark:text-[#A4AC9B] font-manrope">
            {t("adminDashboard.loadingRevenue")}
          </div>
        )}
      </div>
    </div>
  );
}