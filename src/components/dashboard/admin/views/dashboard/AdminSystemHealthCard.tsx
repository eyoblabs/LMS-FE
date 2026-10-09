"use client";

import React, { useEffect } from "react";
import { ServerCrash, Activity } from "lucide-react";
import { useAdminAnalyticsStore } from "@/stores/admin/useAdminAnalyticsStore";
import { useI18n } from "@/i18n";

const formatMs = (ms: number | null) => (ms == null ? "—" : `${ms}ms`);

export function AdminSystemHealthCard() {
  const { t } = useI18n();
  const { health, fetchHealth } = useAdminAnalyticsStore();

  useEffect(() => {
    fetchHealth();
    const timer = setInterval(() => {
      fetchHealth();
    }, 30000);
    return () => {
      clearInterval(timer);
    };
  }, [fetchHealth]);

  const healthy = health?.status === "ok";
  const dbOk = health?.services.database === "ok";
  const cacheOk = health?.services.cache === "ok";

  return (
    <div className="bg-white dark:bg-[#182015] rounded-2xl p-5 border border-[#EBE8DC] dark:border-[#283522] shadow-xs flex flex-col justify-between transition-colors">
      <div className="flex items-start justify-between">
        <div>
          <span className="text-[10px] font-bold tracking-wider text-[#7B8573] dark:text-[#A4AC9B] uppercase font-manrope">
            {t("adminDashboard.systemHealth")}
          </span>
          <h4 className="text-sm font-bold font-bricolage text-[#1E281C] dark:text-[#F3F5EE] mt-1">
            {health == null
              ? t("adminDashboard.checking")
              : healthy
                ? t("adminDashboard.allSystemsOperational")
                : t("adminDashboard.degraded")}
          </h4>
        </div>

        <div
          className={`w-11 h-11 rounded-full border-2 flex items-center justify-center font-bold text-xs bg-[#F1F6F0] dark:bg-[#20291B] ${
            healthy
              ? "border-[#3E6B39] text-[#284924] dark:text-[#7EB574]"
              : "border-[#D9A441] text-[#9E731C] dark:text-[#E0B85C]"
          }`}
        >
          {health?.latencyMs != null ? formatMs(health.latencyMs) : "—"}
        </div>
      </div>

      <div className="mt-4 space-y-2 font-manrope">
        <div className="flex items-center justify-between text-xs text-[#525B4C] dark:text-[#A4AC9B]">
          <div className="flex items-center gap-2">
            <span className={`w-1.5 h-1.5 rounded-full ${healthy ? "bg-[#3E6B39] dark:bg-[#7EB574]" : "bg-[#D9A441]"}`} />
            <Activity className="w-3.5 h-3.5 text-[#7A8272] dark:text-[#8D9686]" />
            <span>{t("adminDashboard.apiLatency")}</span>
          </div>
          <span className="font-semibold text-[#1E281C] dark:text-[#F3F5EE]">{health ? formatMs(health.latencyMs) : "—"}</span>
        </div>
        <div className="flex items-center justify-between text-xs text-[#525B4C] dark:text-[#A4AC9B]">
          <div className="flex items-center gap-2">
            <span className={`w-1.5 h-1.5 rounded-full ${dbOk ? "bg-[#3E6B39] dark:bg-[#7EB574]" : "bg-[#D9A441]"}`} />
            <ServerCrash className="w-3.5 h-3.5 text-[#7A8272] dark:text-[#8D9686]" />
            <span>{t("adminDashboard.database")}</span>
          </div>
          <span className="font-semibold text-[#1E281C] dark:text-[#F3F5EE]">
            {health ? (dbOk ? t("adminDashboard.serviceOk") : t("adminDashboard.serviceError")) : "—"}
          </span>
        </div>
        <div className="flex items-center justify-between text-xs text-[#525B4C] dark:text-[#A4AC9B]">
          <div className="flex items-center gap-2">
            <span className={`w-1.5 h-1.5 rounded-full ${cacheOk ? "bg-[#3E6B39] dark:bg-[#7EB574]" : "bg-[#D9A441]"}`} />
            <Activity className="w-3.5 h-3.5 text-[#7A8272] dark:text-[#8D9686]" />
            <span>{t("adminDashboard.cache")}</span>
          </div>
          <span className="font-semibold text-[#1E281C] dark:text-[#F3F5EE]">
            {health ? (cacheOk ? t("adminDashboard.serviceOk") : t("adminDashboard.serviceError")) : "—"}
          </span>
        </div>
      </div>
    </div>
  );
}