"use client";

import React from "react";
import { Search, Filter, LayoutList, LayoutGrid } from "lucide-react";
import { useAdminPaymentsStore } from "@/stores/admin/useAdminPaymentsStore";
import { PaymentStatus } from "@/types/admin/payments";
import { useI18n } from "@/i18n";
import { PAYMENT_PROVIDER_FILTER_KEY, PAYMENT_PROVIDER_KEY, PAYMENT_PROVIDERS, PAYMENT_STATUS_FILTER_KEY } from "./paymentKeys";

export function PaymentsToolbar() {
  const { search, statusFilter, providerFilter, viewMode, setSearch, setStatusFilter, setProviderFilter, setViewMode } =
    useAdminPaymentsStore();
  const { t } = useI18n();

  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 p-3 bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] shadow-sm mb-4">
      <div className="relative flex-1">
        <Search className="w-4 h-4 text-[#7E8272] dark:text-[#A6A89B] absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t("adminPayments.searchPlaceholder")}
          className="w-full pl-9 pr-3.5 py-1.5 rounded-lg bg-[#F8F7F0] dark:bg-[#121610] border border-[#E8E6DC] dark:border-[#2A2F22] text-xs text-[#292907] dark:text-[#ECE9DD] placeholder:text-[#A6A89B] focus:outline-none focus:ring-1 focus:ring-[#D9A441]"
        />
      </div>

      <div className="flex items-center gap-2.5 flex-wrap">
        <div className="flex items-center gap-1.5">
          <Filter className="w-3.5 h-3.5 text-[#7E8272]" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as PaymentStatus | "ALL")}
            className="px-2.5 py-1.5 rounded-lg bg-[#F8F7F0] dark:bg-[#121610] border border-[#E8E6DC] dark:border-[#2A2F22] text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-none"
          >
            <option value="ALL">{t(PAYMENT_STATUS_FILTER_KEY.ALL)}</option>
            <option value="COMPLETED">{t(PAYMENT_STATUS_FILTER_KEY.COMPLETED)}</option>
            <option value="PENDING">{t(PAYMENT_STATUS_FILTER_KEY.PENDING)}</option>
            <option value="FAILED">{t(PAYMENT_STATUS_FILTER_KEY.FAILED)}</option>
            <option value="REFUNDED">{t(PAYMENT_STATUS_FILTER_KEY.REFUNDED)}</option>
          </select>
        </div>

        <select
          value={providerFilter}
          onChange={(e) => setProviderFilter(e.target.value)}
          className="px-2.5 py-1.5 rounded-lg bg-[#F8F7F0] dark:bg-[#121610] border border-[#E8E6DC] dark:border-[#2A2F22] text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-none"
        >
          <option value="ALL">{t(PAYMENT_PROVIDER_FILTER_KEY.ALL)}</option>
          {PAYMENT_PROVIDERS.map((provider) => (
            <option key={provider} value={provider}>
              {t(PAYMENT_PROVIDER_KEY[provider])}
            </option>
          ))}
        </select>

        <div className="flex items-center rounded-lg border border-[#E8E6DC] dark:border-[#2A2F22] p-0.5 bg-[#F8F7F0] dark:bg-[#121610]">
          <button
            onClick={() => setViewMode("table")}
            className={`p-1.5 rounded ${viewMode === "table" ? "bg-white dark:bg-[#1E2419] shadow-xs text-[#D9A441]" : "text-[#7E8272]"}`}
            title={t("adminPayments.tableView")}
          >
            <LayoutList className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setViewMode("grid")}
            className={`p-1.5 rounded ${viewMode === "grid" ? "bg-white dark:bg-[#1E2419] shadow-xs text-[#D9A441]" : "text-[#7E8272]"}`}
            title={t("adminPayments.gridView")}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
