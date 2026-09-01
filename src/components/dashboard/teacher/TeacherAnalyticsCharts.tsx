"use client";

import {
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer,
} from "recharts";
import { ChartContainer, ChartConfig, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { useI18n } from "@/i18n";

const engagementConfig: ChartConfig = { value: { label: "Engagement", color: "#D9A441" } };
const dropoffConfig: ChartConfig = { value: { label: "Drop-off", color: "#BF6A50" } };

export function EngagementBarChart({ data }: { data: { label: string; value: number }[] }) {
  return (
    <ChartContainer config={engagementConfig} className="h-full w-full">
      <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <XAxis dataKey="label" tickLine={false} axisLine={false} fontSize={11} stroke="#77796E" />
        <YAxis hide domain={[0, 100]} />
        <Tooltip cursor={{ fill: "#F5F6EE" }} />
        <Bar dataKey="value" fill="#D9A441" radius={[4, 4, 0, 0]} maxBarSize={40} />
      </BarChart>
    </ChartContainer>
  );
}

export function DropoffHorizontalBar({ data }: { data: { lesson: string; value: number }[] }) {
  const { t } = useI18n();
  return (
    <ChartContainer config={dropoffConfig} className="h-full w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 0, right: 40, left: -10, bottom: 0 }} barSize={14}>
          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="var(--border)" />
          <XAxis type="number" hide domain={[0, 100]} />
          <YAxis type="category" dataKey="lesson" axisLine={false} tickLine={false} width={90}
            tick={{ fontSize: 10, fill: "#292907", fontWeight: 600 }} />
          <ChartTooltip cursor={{ fill: "transparent" }}
            content={<ChartTooltipContent formatter={(value) => [`${value}%`, t("analytics.dropoffTooltip")]} />} />
          <Bar dataKey="value" fill="#BF6A50" radius={[0, 4, 4, 0]} background={{ fill: "var(--muted)" }} />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}

export function CompletionBars({ data }: { data: { name: string; value: number }[] }) {
  return (
    <div className="space-y-4">
      {data.map((c, idx) => (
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
  );
}
