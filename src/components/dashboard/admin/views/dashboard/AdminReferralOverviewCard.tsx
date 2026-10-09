"use client";

import React, { useMemo } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Award, Users, Compass, Share2 } from "lucide-react";
import { useAdminAnalyticsStore } from "@/stores/admin/useAdminAnalyticsStore";
import { useAdminUIStore } from "@/stores/admin/useAdminUIStore";
import { useI18n, formatNumber } from "@/i18n";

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
];

export function AdminReferralOverviewCard() {
  const router = useRouter();
  const { t, language } = useI18n();
  const num = (v: number) => formatNumber(v, language);
  const { data } = useAdminAnalyticsStore();
  const setSection = useAdminUIStore((s) => s.setSection);

  const referrals = data?.referrals;
  const totalTracked = referrals?.totalTracked ?? 0;
  const sources = useMemo(() => referrals?.sources ?? [], [referrals]);

  const topChannel = useMemo(() => {
    if (!sources.length) return null;
    return [...sources].sort((a, b) => b.count - a.count)[0];
  }, [sources]);

  const handleNavigateToReports = () => {
    setSection("reports", "referrals");
    router.push("/dashboard/admin/reports");
  };

  return (
    <div className="bg-white dark:bg-[#182015] rounded-2xl p-6 border border-[#EBE8DC] dark:border-[#283522] shadow-xs transition-colors">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[#EBE8DC] dark:border-[#283522]">
        <div>
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-[#D9A441]" />
            <span className="text-[11px] font-bold tracking-wider text-[#7B8573] dark:text-[#A4AC9B] uppercase font-manrope">
              {t("adminDashboard.referralChannels")}
            </span>
          </div>
          <p className="text-xs text-[#7A8272] dark:text-[#A4AC9B] mt-0.5 font-manrope">
            {t("adminDashboard.referralChannelsSubtitle")}
          </p>
        </div>

        <button
          type="button"
          onClick={handleNavigateToReports}
          className="self-start sm:self-auto flex items-center gap-1.5 text-xs font-semibold text-[#30402C] dark:text-[#ECE9DD] hover:text-[#1E281C] px-3.5 py-1.5 rounded-xl border border-[#E0DED4] dark:border-[#333E2B] hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer font-manrope shadow-2xs"
        >
          <span>{t("adminDashboard.viewAllReferrals")}</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-5">
        {/* Left Column: Totals & Leading Badge (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
          <div className="p-4 rounded-xl bg-[#F8F7F0] dark:bg-[#20291B] border border-[#E8E6DC] dark:border-[#283522] flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold text-[#7E8272] dark:text-[#A4AC9B] uppercase font-manrope">
                {t("adminReports.referrals.totalTracked")}
              </span>
              <div className="text-2xl font-bold font-bricolage text-[#1E281C] dark:text-[#F3F5EE] mt-0.5">
                {num(totalTracked)}
              </div>
              <p className="text-xs text-[#7E8272] dark:text-[#A4AC9B]">
                Registered students tracked
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-[#30402C]/10 dark:bg-[#30402C]/30 flex items-center justify-center text-[#30402C] dark:text-[#7EB574]">
              <Users className="w-5 h-5" />
            </div>
          </div>

          {topChannel ? (
            <div className="p-4 rounded-xl bg-[#F8F7F0] dark:bg-[#20291B] border border-[#E8E6DC] dark:border-[#283522] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#D9A441]/15 text-[#D9A441] flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-[#7E8272] dark:text-[#A4AC9B] uppercase font-manrope">
                    Top Channel
                  </span>
                  <p className="text-sm font-bold text-[#1E281C] dark:text-[#F3F5EE]">
                    {CHANNEL_LABELS[topChannel.source.toLowerCase()] || topChannel.source}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-sm font-bold text-[#30402C] dark:text-[#7EB574]">
                  {num(topChannel.percentage)}%
                </span>
                <p className="text-[11px] text-[#7E8272] dark:text-[#A4AC9B]">
                  {num(topChannel.count)} learners
                </p>
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-[#F8F7F0] dark:bg-[#20291B] border border-[#E8E6DC] dark:border-[#283522] text-xs text-[#7E8272] dark:text-[#A4AC9B] flex items-center gap-2">
              <Share2 className="w-4 h-4 text-[#D9A441]" />
              <span>No acquisition data collected yet.</span>
            </div>
          )}
        </div>

        {/* Right Column: Channel Breakdown List (7 cols) */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-3">
          {sources.slice(0, 5).map((s, idx) => {
            const label = CHANNEL_LABELS[s.source.toLowerCase()] || s.source;
            const color = PALETTE[idx % PALETTE.length];
            return (
              <div key={s.source}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-semibold text-[#292907] dark:text-[#ECE9DD] flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full inline-block"
                      style={{ backgroundColor: color }}
                    />
                    {label}
                  </span>
                  <span className="text-[#7E8272] dark:text-[#A4AC9B] text-[11px] font-medium">
                    <strong className="text-[#292907] dark:text-[#F3F5EE]">{num(s.count)}</strong> ({num(s.percentage)}%)
                  </span>
                </div>
                <div className="w-full bg-[#E8E6DC]/60 dark:bg-[#252E20] h-2 rounded-full overflow-hidden">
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
            <div className="py-6 text-center text-xs text-[#7A8272] dark:text-[#A4AC9B] font-manrope">
              {t("adminDashboard.noReferralData")}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
