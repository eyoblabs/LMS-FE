"use client";

import React from "react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from "recharts";
import {
  ChartContainer,
  ChartConfig,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { useI18n } from "@/i18n";

interface ActivityPoint {
  day: string;
  approved: number;
  inReview: number;
}

const DEFAULT_ACTIVITY: ActivityPoint[] = [
  { day: "Mon", approved: 3, inReview: 2 },
  { day: "Tue", approved: 5, inReview: 3 },
  { day: "Wed", approved: 4, inReview: 1 },
  { day: "Thu", approved: 6, inReview: 4 },
  { day: "Fri", approved: 7, inReview: 2 },
  { day: "Sat", approved: 2, inReview: 1 },
  { day: "Sun", approved: 1, inReview: 1 },
];

interface GemgamiActivityChartProps {
  data?: ActivityPoint[];
  isLoading?: boolean;
}

export function GemgamiActivityChart({
  data = DEFAULT_ACTIVITY,
  isLoading = false,
}: GemgamiActivityChartProps) {
  const { t } = useI18n();

  if (isLoading) {
    return (
      <div className="p-6 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-2xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1.5">
            <div className="h-4 w-36 rounded shimmer-strong" />
            <div className="h-3 w-28 rounded shimmer" />
          </div>
          <div className="flex gap-3">
            <div className="h-3 w-20 rounded shimmer" />
            <div className="h-3 w-20 rounded shimmer" />
          </div>
        </div>
        <div className="h-48 w-full rounded-xl shimmer-medium" />
      </div>
    );
  }

  const chartConfig: ChartConfig = {
    approved: {
      label: t("gemgamiDashboard.completedReviews"),
      color: "#30402C",
    },
    inReview: {
      label: t("gemgamiDashboard.underReviewLegend"),
      color: "#D9A441",
    },
  };

  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-2xs space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold font-bricolage text-[#292907] dark:text-[#ECE9DD]">
            {t("gemgamiDashboard.weeklyActivityTitle")}
          </h2>
          <p className="text-xs text-[#77796E] dark:text-[#A8AB9D] mt-0.5">
            {t("gemgamiSidebar.committeeTitle")} throughput
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs font-medium">
          <span className="flex items-center gap-1.5 text-[#30402C] dark:text-[#93A085]">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#30402C]" />
            {t("gemgamiDashboard.completedReviews")}
          </span>
          <span className="flex items-center gap-1.5 text-[#8C6D1F] dark:text-[#D9A441]">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#D9A441]" />
            {t("gemgamiDashboard.underReviewLegend")}
          </span>
        </div>
      </div>

      <div className="h-48 w-full pt-2">
        <ChartContainer config={chartConfig} className="h-full w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <XAxis
                dataKey="day"
                tickLine={false}
                axisLine={false}
                fontSize={11}
                stroke="#77796E"
              />
              <YAxis hide domain={[0, "dataMax + 2"]} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar
                dataKey="approved"
                fill="#30402C"
                radius={[4, 4, 0, 0]}
                maxBarSize={28}
              />
              <Bar
                dataKey="inReview"
                fill="#D9A441"
                radius={[4, 4, 0, 0]}
                maxBarSize={28}
              />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </div>
    </div>
  );
}
