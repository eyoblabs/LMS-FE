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

const chartConfig: ChartConfig = {
  amount: { label: "Revenue", color: "#4E6E48" },
};

const formatETB = (n: number) =>
  n.toLocaleString("en-US", { maximumFractionDigits: n >= 1000 ? 0 : 2 });

const PERIODS = ["Last 6 months", "Last 12 months", "Year to date"] as const;

export function AdminRevenueChartCard() {
  const { data } = useAdminAnalyticsStore();
  const [period, setPeriod] = useState<(typeof PERIODS)[number]>("Last 6 months");

  const points = useMemo(() => data?.revenueByMonth ?? [], [data]);
  const currentYear = points.length ? (points[points.length - 1].month.split(" ")[1] ?? "") : "";

  const visible = useMemo(() => {
    if (!points.length) return [];
    if (period === "Last 12 months") return points;
    if (period === "Year to date") return points.filter((p) => p.month.endsWith(` ${currentYear}`));
    return points.slice(-6);
  }, [points, period, currentYear]);

  const total = data?.totalRevenue ?? 0;

  return (
    <div className="bg-white rounded-2xl p-6 border border-[#EBE8DC] shadow-xs flex flex-col justify-between">
      <div className="flex items-start justify-between mb-4">
        <div>
          <span className="text-[10px] font-bold tracking-wider text-[#7B8573] uppercase font-manrope">
            REVENUE OVERVIEW
          </span>
          <div className="flex items-baseline gap-2 mt-1">
            <h3 className="text-xl font-bold font-bricolage text-[#1E281C]">ETB {formatETB(total)}</h3>
            <span className="text-xs font-semibold text-[#3E6B39] font-manrope">
              {data && data.revenueDelta >= 0 ? "+" : ""}
              {data?.revenueDelta ?? 0}%
            </span>
          </div>
        </div>

        <div className="relative">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value as (typeof PERIODS)[number])}
            className="appearance-none bg-white border border-[#E0DED4] rounded-lg px-3 py-1.5 pr-8 text-xs font-medium text-[#292907] cursor-pointer hover:bg-black/5 transition-colors focus:outline-none focus:ring-1 focus:ring-[#304831]"
          >
            {PERIODS.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
          <ChevronDown className="w-3.5 h-3.5 absolute right-2.5 top-1/2 -translate-y-1/2 text-[#7B8272] pointer-events-none" />
        </div>
      </div>

      <div className="h-44">
        {visible.length ? (
          <ChartContainer config={chartConfig} className="h-full w-full">
            <BarChart data={visible} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis dataKey="shortMonth" tickLine={false} axisLine={false} fontSize={11} stroke="#77796E" />
              <YAxis hide domain={[0, (max: number) => max * 1.2]} />
              <ChartTooltip
                cursor={{ fill: "#F5F6EE" }}
                content={<ChartTooltipContent formatter={(value) => `ETB ${formatETB(Number(value))}`} />}
              />
              <Bar dataKey="amount" fill="#4E6E48" radius={[4, 4, 0, 0]} maxBarSize={34} />
            </BarChart>
          </ChartContainer>
        ) : (
          <div className="h-full flex items-center justify-center text-xs text-[#8A9184] font-manrope">
            Loading revenue data…
          </div>
        )}
      </div>
    </div>
  );
}