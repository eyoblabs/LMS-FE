"use client";

import React from "react";
import { useAdminReportsStore } from "@/stores/admin/useAdminReportsStore";
import { Activity, Server, Database, HardDrive, Wifi } from "lucide-react";
import { useI18n, formatNumber } from "@/i18n";

export function PlatformReportsView() {
  const { platform } = useAdminReportsStore();
  const { t, language } = useI18n();
  const num = (value: number) => formatNumber(value, language);

  const metrics = [
    { label: t("adminReports.platform.coreApiAvailability"), value: `${num(platform?.uptimePercentage ?? 99.98)}%`, icon: Activity, desc: t("adminReports.platform.rollingUptimeSla") },
    { label: t("adminReports.platform.activeConcurrentSessions"), value: t("adminReports.platform.usersCount", { n: num(platform?.activeConcurrentUsers ?? 14) }), icon: Wifi, desc: t("adminReports.platform.liveWebsocketConnections") },
    { label: t("adminReports.platform.avgApiLatency"), value: t("adminReports.platform.milliseconds", { n: num(platform?.apiLatencyMs ?? 42) }), icon: Server, desc: t("adminReports.platform.p95ResponseTime") },
    { label: t("adminReports.platform.mediaManuscriptStorage"), value: t("adminReports.platform.gigabytes", { n: num(platform?.storageUsedGb ?? 12.4) }), icon: HardDrive, desc: t("adminReports.platform.audioChantsPdfsVideo") },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m, idx) => {
          const Icon = m.icon;
          return (
            <div key={idx} className="p-4 rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] bg-white dark:bg-[#1E2419] shadow-sm">
              <div className="p-2 w-fit rounded-lg bg-[#30402C]/10 text-[#30402C] dark:text-[#A3B88C] mb-3">
                <Icon className="w-5 h-5" />
              </div>
              <div className="text-xl font-bold text-[#292907] dark:text-[#ECE9DD] font-manrope">{m.value}</div>
              <div className="text-xs font-semibold text-[#292907] dark:text-[#ECE9DD] mt-1">{m.label}</div>
              <div className="text-[11px] text-[#7E8272] mt-0.5">{m.desc}</div>
            </div>
          );
        })}
      </div>

      <div className="p-5 rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] bg-white dark:bg-[#1E2419] shadow-sm">
        <h3 className="text-sm font-bold text-[#292907] dark:text-[#ECE9DD] mb-1">{t("adminReports.platform.infraHealthLog")}</h3>
        <p className="text-xs text-[#7E8272] mb-4">{t("adminReports.platform.infraSubtitle")}</p>
        <div className="space-y-2 text-xs">
          <div className="flex justify-between items-center p-2 rounded-lg bg-[#F8F7F0] dark:bg-[#121610]">
            <span className="font-semibold text-[#292907] dark:text-[#ECE9DD]">{t("adminReports.platform.postgresLabel")}</span>
            <span className="text-emerald-600 font-bold">{t("adminReports.platform.postgresHealthy", { n: num(8) })}</span>
          </div>
          <div className="flex justify-between items-center p-2 rounded-lg bg-[#F8F7F0] dark:bg-[#121610]">
            <span className="font-semibold text-[#292907] dark:text-[#ECE9DD]">{t("adminReports.platform.livekitLabel")}</span>
            <span className="text-emerald-600 font-bold">{t("adminReports.platform.livekitStatus", { n: num(2) })}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
