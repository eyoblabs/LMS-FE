"use client";

import React from "react";
import { DollarSign, TrendingUp, CheckCircle, Clock, AlertTriangle, ShieldCheck } from "lucide-react";
import { PaymentStats } from "@/types/admin/payments";
import { useI18n, formatNumber, type TranslationKey } from "@/i18n";

interface PaymentsStatsCardsProps {
  stats: PaymentStats | null;
  isLoading: boolean;
}

export function PaymentsStatsCards({ stats, isLoading }: PaymentsStatsCardsProps) {
  const { t, language } = useI18n();

  const cards: { labelKey: TranslationKey; value: string; icon: typeof DollarSign; color: string; bg: string }[] = [
    { labelKey: "adminPayments.statTotalRevenue", value: stats?.totalRevenue ? `${formatNumber(stats.totalRevenue, language)} ETB` : "0 ETB", icon: DollarSign, color: "text-[#40572D] dark:text-[#6E8F4E]", bg: "bg-[#40572D]/10" },
    { labelKey: "adminPayments.statMonthlyVolume", value: stats?.monthlyVolume ? `${formatNumber(stats.monthlyVolume, language)} ETB` : "0 ETB", icon: TrendingUp, color: "text-[#D9A441]", bg: "bg-[#D9A441]/10" },
    { labelKey: "adminPayments.statSuccessfulCleared", value: formatNumber(stats?.successfulTransactions ?? 0, language), icon: CheckCircle, color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-500/10" },
    { labelKey: "adminPayments.statPendingProcessing", value: formatNumber(stats?.pendingCount ?? 0, language), icon: Clock, color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-500/10" },
    { labelKey: "adminPayments.statFailedDeclined", value: formatNumber(stats?.failedCount ?? 0, language), icon: AlertTriangle, color: "text-rose-600 dark:text-rose-400", bg: "bg-rose-500/10" },
    { labelKey: "adminPayments.statActiveGateways", value: `${formatNumber(stats?.activeGateways ?? 0, language)} ${t("adminPayments.statLiveSuffix")}`, icon: ShieldCheck, color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-500/10" },
  ];

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5 my-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="p-3.5 rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] bg-white dark:bg-[#1E2419] shimmer">
            <div className="w-8 h-8 rounded-lg bg-black/10 dark:bg-white/10 mb-3" />
            <div className="w-12 h-5 bg-black/10 dark:bg-white/10 rounded mb-1.5" />
            <div className="w-20 h-3 bg-black/10 dark:bg-white/10 rounded" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5 my-6">
      {cards.map((c, i) => {
        const Icon = c.icon;
        return (
          <div
            key={i}
            className="p-3.5 rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] bg-white dark:bg-[#1E2419] shadow-sm hover:shadow-md transition-shadow"
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-2.5 ${c.bg} ${c.color}`}>
              <Icon className="w-4 h-4" />
            </div>
            <div className="text-lg font-bold text-[#292907] dark:text-[#ECE9DD] font-manrope truncate">
              {c.value}
            </div>
            <div className="text-[11px] font-medium text-[#7E8272] dark:text-[#A6A89B] mt-0.5 truncate">
              {t(c.labelKey)}
            </div>
          </div>
        );
      })}
    </div>
  );
}
