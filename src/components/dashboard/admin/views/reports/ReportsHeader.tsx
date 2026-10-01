"use client";

import React from "react";
import { BarChart3, Download, RefreshCw, Calendar } from "lucide-react";
import { useAdminReportsStore } from "@/stores/admin/useAdminReportsStore";
import { useI18n } from "@/i18n";

interface ReportsHeaderProps {
  onRefresh: () => void;
  isRefreshing?: boolean;
}

export function ReportsHeader({ onRefresh, isRefreshing = false }: ReportsHeaderProps) {
  const { dateRange, setDateRange } = useAdminReportsStore();
  const { t } = useI18n();

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#E8E6DC] dark:border-[#2A2F22]">
      <div>
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-[#556B3A]/15 text-[#556B3A] dark:text-[#A3B88C]">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#292907] dark:text-[#ECE9DD] font-manrope">
              {t("adminReports.title")}
            </h1>
            <p className="text-xs text-[#7E8272] dark:text-[#A6A89B] mt-0.5">
              {t("adminReports.subtitle")}
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 self-end sm:self-auto">
        <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#E8E6DC] dark:border-[#2A2F22] bg-white dark:bg-[#1E2419] text-xs text-[#292907] dark:text-[#ECE9DD]">
          <Calendar className="w-3.5 h-3.5 text-[#7E8272]" />
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value as "7d" | "30d" | "90d" | "all")}
            className="bg-transparent focus:outline-none cursor-pointer"
          >
            <option value="7d">{t("adminReports.dateRange.last7")}</option>
            <option value="30d">{t("adminReports.dateRange.last30")}</option>
            <option value="90d">{t("adminReports.dateRange.lastQuarter")}</option>
            <option value="all">{t("adminReports.dateRange.allTime")}</option>
          </select>
        </div>

        <button
          onClick={onRefresh}
          disabled={isRefreshing}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E8E6DC] dark:border-[#2A2F22] text-xs font-medium text-[#292907] dark:text-[#ECE9DD] hover:bg-[#F0EEE6] dark:hover:bg-[#20271C] transition-colors"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin text-[#D9A441]" : ""}`} />
          <span>{t("adminReports.refresh")}</span>
        </button>
      </div>
    </div>
  );
}
