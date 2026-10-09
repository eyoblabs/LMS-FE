"use client";

import React, { useMemo, useState } from "react";
import {
  Share2,
  Users,
  Award,
  MessageSquare,
  Search,
  Compass,
  Sparkles,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from "recharts";
import { useAdminReportsStore } from "@/stores/admin/useAdminReportsStore";
import { useI18n, formatNumber } from "@/i18n";
import { ReferralSourceMetric, ReferralOtherEntry } from "@/types/admin/reports";

const CHANNEL_LABELS: Record<string, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  telegram: "Telegram",
  tiktok: "TikTok",
  youtube: "YouTube",
  twitter: "Twitter / X",
  friend: "Friend / Family",
  church: "Church / Sunday School",
  other: "Other (Custom)",
};

const PALETTE = [
  "#30402C", // Forest Deep
  "#D9A441", // Gubaye Gold
  "#40572D", // Forest Medium
  "#8F6E25", // Ochre
  "#556B3A", // Sage Forest
  "#B8860B", // Dark Goldenrod
  "#202E1E", // Dark Slate Forest
  "#6A8256", // Light Forest
  "#9C7A28", // Raw Gold
];

export function ReferralReportsView() {
  const { t, language } = useI18n();
  const num = (v: number) => formatNumber(v, language);
  const { referrals, isLoading } = useAdminReportsStore();
  const [searchTerm, setSearchTerm] = useState("");

  const sources: ReferralSourceMetric[] = useMemo(() => {
    return referrals?.sources ?? [];
  }, [referrals]);

  const otherEntries: ReferralOtherEntry[] = useMemo(() => {
    return referrals?.otherBreakdown ?? [];
  }, [referrals]);

  const totalTracked = referrals?.totalTracked ?? 0;

  const topChannel = useMemo(() => {
    if (!sources.length) return null;
    return [...sources].sort((a, b) => b.count - a.count)[0];
  }, [sources]);

  const chartData = useMemo(() => {
    return sources.map((s) => ({
      name: CHANNEL_LABELS[s.source.toLowerCase()] || s.source,
      sourceKey: s.source,
      count: s.count,
      percentage: s.percentage,
    }));
  }, [sources]);

  const filteredOtherEntries = useMemo(() => {
    if (!searchTerm.trim()) return otherEntries;
    const q = searchTerm.toLowerCase();
    return otherEntries.filter((e) => e.text.toLowerCase().includes(q));
  }, [otherEntries, searchTerm]);

  if (isLoading && !referrals) {
    return (
      <div className="h-72 rounded-2xl bg-white/60 dark:bg-[#1E2419]/60 animate-pulse border border-[#E8E6DC]/60" />
    );
  }

  return (
    <div className="space-y-6">
      {/* Overview KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Total Tracked */}
        <div className="bg-white dark:bg-[#1E2419] p-5 rounded-2xl border border-[#E8E6DC] dark:border-[#2A2F22] shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold tracking-wider text-[#7E8272] uppercase font-manrope">
              {t("adminReports.referrals.totalTracked")}
            </span>
            <div className="text-2xl font-bold font-bricolage text-[#292907] dark:text-[#ECE9DD] mt-1">
              {num(totalTracked)}
            </div>
            <p className="text-xs text-[#7E8272] mt-0.5">
              {t("adminReports.referrals.respondents")}
            </p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-[#30402C]/10 dark:bg-[#30402C]/20 flex items-center justify-center text-[#30402C] dark:text-[#A3B88C]">
            <Users className="w-5 h-5" />
          </div>
        </div>

        {/* Top Acquisition Channel */}
        <div className="bg-white dark:bg-[#1E2419] p-5 rounded-2xl border border-[#E8E6DC] dark:border-[#2A2F22] shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold tracking-wider text-[#7E8272] uppercase font-manrope">
              {t("adminReports.referrals.topSource")}
            </span>
            <div className="text-xl font-bold font-bricolage text-[#292907] dark:text-[#ECE9DD] mt-1 truncate max-w-[170px]">
              {topChannel
                ? CHANNEL_LABELS[topChannel.source.toLowerCase()] || topChannel.source
                : "—"}
            </div>
            <p className="text-xs text-[#30402C] dark:text-[#A3B88C] font-semibold mt-0.5">
              {topChannel ? `${num(topChannel.percentage)}% (${num(topChannel.count)})` : "—"}
            </p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-[#D9A441]/15 dark:bg-[#D9A441]/20 flex items-center justify-center text-[#D9A441]">
            <Award className="w-5 h-5" />
          </div>
        </div>

        {/* Other / Write-in Responses */}
        <div className="bg-white dark:bg-[#1E2419] p-5 rounded-2xl border border-[#E8E6DC] dark:border-[#2A2F22] shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold tracking-wider text-[#7E8272] uppercase font-manrope">
              {t("adminReports.referrals.otherResponses")}
            </span>
            <div className="text-2xl font-bold font-bricolage text-[#292907] dark:text-[#ECE9DD] mt-1">
              {num(otherEntries.length)}
            </div>
            <p className="text-xs text-[#7E8272] mt-0.5">
              Custom feedback audited
            </p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-[#40572D]/10 dark:bg-[#40572D]/20 flex items-center justify-center text-[#40572D] dark:text-[#A3B88C]">
            <MessageSquare className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Main Breakdown Section: Chart & Progress Bar List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recharts Bar Distribution (7 cols) */}
        <div className="lg:col-span-7 bg-white dark:bg-[#1E2419] p-6 rounded-2xl border border-[#E8E6DC] dark:border-[#2A2F22] shadow-xs flex flex-col justify-between">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#D9A441]" />
                <h3 className="text-sm font-bold text-[#292907] dark:text-[#ECE9DD]">
                  {t("adminReports.referrals.sourceBreakdown")}
                </h3>
              </div>
              <p className="text-xs text-[#7E8272] mt-0.5">
                Distribution of acquisition channels across all registered learners
              </p>
            </div>
            <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#F8F7F0] dark:bg-[#2A2F22] text-[#7E8272]">
              Live Data
            </span>
          </div>

          <div className="h-64 w-full">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 15, right: 10, left: -20, bottom: 25 }}>
                  <XAxis
                    dataKey="name"
                    tickLine={false}
                    axisLine={{ stroke: "#E8E6DC" }}
                    interval={0}
                    angle={-25}
                    textAnchor="end"
                    fontSize={10}
                    stroke="#7E8272"
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    fontSize={10}
                    stroke="#7E8272"
                    allowDecimals={false}
                  />
                  <Tooltip
                    cursor={{ fill: "rgba(217, 164, 65, 0.08)" }}
                    content={({ active, payload }) => {
                      if (!active || !payload?.length) return null;
                      const item = payload[0].payload;
                      return (
                        <div className="bg-[#292907] text-[#F8F7F0] px-3 py-2 rounded-xl text-xs shadow-lg space-y-1">
                          <p className="font-bold text-[#D9A441]">{item.name}</p>
                          <p className="text-[11px] text-[#ECE9DD]/80">
                            {num(item.count)} learners ({num(item.percentage)}%)
                          </p>
                        </div>
                      );
                    }}
                  />
                  <Bar dataKey="count" radius={[6, 6, 0, 0]} maxBarSize={36}>
                    {chartData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={PALETTE[index % PALETTE.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-xs text-[#7E8272]">
                <Share2 className="w-8 h-8 text-[#E8E6DC] mb-2" />
                <p>{t("adminReports.referrals.noOtherResponses")}</p>
              </div>
            )}
          </div>
        </div>

        {/* Detailed Channel Table / Progress List (5 cols) */}
        <div className="lg:col-span-5 bg-white dark:bg-[#1E2419] p-6 rounded-2xl border border-[#E8E6DC] dark:border-[#2A2F22] shadow-xs flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-[#292907] dark:text-[#ECE9DD]">
              Channel Share
            </h3>
            <span className="text-xs font-semibold text-[#7E8272]">
              {sources.length} sources active
            </span>
          </div>

          <div className="space-y-3.5 overflow-y-auto max-h-72 pr-1 divide-y divide-[#E8E6DC]/40 dark:divide-[#2A2F22]/40">
            {sources.map((s, idx) => {
              const label = CHANNEL_LABELS[s.source.toLowerCase()] || s.source;
              const color = PALETTE[idx % PALETTE.length];
              return (
                <div key={s.source} className="pt-3 first:pt-0">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-semibold text-[#292907] dark:text-[#ECE9DD] flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full inline-block"
                        style={{ backgroundColor: color }}
                      />
                      {label}
                    </span>
                    <span className="text-[#7E8272] font-medium">
                      <strong className="text-[#292907] dark:text-[#ECE9DD]">{num(s.count)}</strong> ({num(s.percentage)}%)
                    </span>
                  </div>
                  <div className="w-full bg-[#E8E6DC]/60 dark:bg-[#2A2F22] h-2 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.min(100, Math.max(s.percentage, 2))}%`,
                        backgroundColor: color,
                      }}
                    />
                  </div>
                </div>
              );
            })}

            {sources.length === 0 && (
              <p className="text-xs text-[#7E8272] py-4 text-center">
                No referral responses yet.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Write-in "Other" Feedback Audit Table */}
      <div className="bg-white dark:bg-[#1E2419] rounded-2xl border border-[#E8E6DC] dark:border-[#2A2F22] overflow-hidden shadow-xs">
        <div className="p-5 border-b border-[#E8E6DC] dark:border-[#2A2F22] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#D9A441]" />
              <h3 className="text-sm font-bold text-[#292907] dark:text-[#ECE9DD]">
                {t("adminReports.referrals.otherDetailTitle")}
              </h3>
            </div>
            <p className="text-xs text-[#7E8272] mt-0.5">
              {t("adminReports.referrals.otherDetailSubtitle")}
            </p>
          </div>

          <div className="relative max-w-xs w-full">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#7E8272]" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search feedback..."
              className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl bg-[#F8F7F0] dark:bg-[#171D12] border border-[#E8E6DC] dark:border-[#2A2F22] text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-1 focus:ring-[#D9A441]"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0]/80 dark:bg-[#171D12]/80 text-[11px] font-bold text-[#7E8272] dark:text-[#A6A89B] uppercase font-manrope">
                <th className="py-3 px-5 w-16">#</th>
                <th className="py-3 px-5">{t("adminReports.referrals.otherResponses")}</th>
                <th className="py-3 px-5 w-44">{t("adminReports.referrals.date")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E6DC]/60 dark:divide-[#2A2F22]/60">
              {filteredOtherEntries.map((entry, idx) => {
                const formattedDate = entry.createdAt
                  ? new Date(entry.createdAt).toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })
                  : "—";

                return (
                  <tr
                    key={entry.id || idx}
                    className="hover:bg-[#F8F7F0]/50 dark:hover:bg-[#141B12]/50 transition-colors"
                  >
                    <td className="py-3 px-5 text-[#7E8272] font-mono font-medium">
                      {idx + 1}
                    </td>
                    <td className="py-3 px-5 font-medium text-[#292907] dark:text-[#ECE9DD]">
                      <span className="inline-block px-2.5 py-1 rounded-lg bg-[#F8F7F0] dark:bg-[#2A2F22] border border-[#E8E6DC]/60 dark:border-[#3A3F32]">
                        &ldquo;{entry.text}&rdquo;
                      </span>
                    </td>
                    <td className="py-3 px-5 text-[#7E8272]">
                      {formattedDate}
                    </td>
                  </tr>
                );
              })}

              {filteredOtherEntries.length === 0 && (
                <tr>
                  <td colSpan={3} className="py-8 text-center text-xs text-[#7E8272]">
                    {searchTerm ? "No matching custom responses found." : t("adminReports.referrals.noOtherResponses")}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
