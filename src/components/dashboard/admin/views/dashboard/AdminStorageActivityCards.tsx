"use client";

import React from "react";
import { ArrowUpRight, AlertCircle, CheckCircle2, UserPlus, Inbox, RefreshCw } from "lucide-react";
import { useAdminAnalyticsStore } from "@/stores/admin/useAdminAnalyticsStore";
import { useAdminUIStore } from "@/stores/admin/useAdminUIStore";
import { useI18n, type TranslationKey } from "@/i18n";

const fmtBytes = (n: number) => {
  const units = ["B", "KB", "MB", "GB", "TB"];
  let size = n;
  for (const unit of units) {
    if (size < 1024 || unit === "TB") return `${size.toFixed(unit === "B" ? 0 : 1)} ${unit}`;
    size /= 1024;
  }
  return `${n} B`;
};

/** `storage.level` is a fixed backend enum — map it, never compare translated text. */
const LEVEL_BADGE_KEY = {
  ok: null,
  warning: "adminStatus.lowSpace",
  critical: "adminStatus.veryLowSpace",
  full: "adminStatus.storageFull",
} as const satisfies Record<string, TranslationKey | null>;

export function AdminStorageCard() {
  const { t } = useI18n();
  const { data, fetchAnalytics, isLoading } = useAdminAnalyticsStore();
  const storage = data?.storage;
  const percentage = storage?.percentage ?? null;
  const breakdown = storage?.breakdown ?? {};
  const level = LEVEL_BADGE_KEY[storage?.level ?? "ok"] as TranslationKey | null;
  const setSection = useAdminUIStore((s) => s.setSection);
  const setSettingsTab = useAdminUIStore((s) => s.setSettingsTab);
  const goToSettingsStorage = () => {
    setSettingsTab("storage");
    setSection("settings");
  };

  return (
    <div className="bg-white dark:bg-[#182015] rounded-2xl p-5 border border-[#EBE8DC] dark:border-[#283522] shadow-xs flex flex-col justify-between transition-colors">
      <div className="flex items-start justify-between">
        <div>
          <span className="text-[10px] font-bold tracking-wider text-[#7B8573] dark:text-[#A4AC9B] uppercase font-manrope">
            {t("adminDashboard.storage")}
          </span>
          <div className="mt-1">
            <span className="text-xl font-bold font-bricolage text-[#1E281C] dark:text-[#F3F5EE]">{storage?.usedFormatted ?? "—"}</span>
            {storage?.totalFormatted && (
              <span className="text-xs text-[#7A8272] dark:text-[#A4AC9B] ml-1.5 font-manrope">
                {t("adminDashboard.ofTotal", { total: storage.totalFormatted })}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button type="button" aria-label={t("adminDashboard.refreshStorage")} onClick={() => fetchAnalytics(true)}
            className="w-7 h-7 rounded-lg border border-[#E5E2D6] dark:border-[#333E2B] flex items-center justify-center text-[#525B4C] dark:text-[#A4AC9B] hover:bg-[#F3F2EB] dark:hover:bg-[#252E20] transition-colors cursor-pointer">
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
          </button>
          {storage?.manageUrl ? (
            <a href={storage.manageUrl} target="_blank" rel="noopener noreferrer"
              className="px-3 py-1.5 bg-[#243624] text-white rounded-lg text-xs font-semibold hover:bg-[#1A281A] transition-colors flex items-center gap-1 cursor-pointer">
              {t("adminDashboard.manageStorage")} →
            </a>
          ) : (
            <button type="button" onClick={goToSettingsStorage}
              className="px-3 py-1.5 bg-[#243624] text-white rounded-lg text-xs font-semibold hover:bg-[#1A281A] transition-colors flex items-center gap-1 cursor-pointer">
              {t("adminDashboard.manageStorage")} →
            </button>
          )}
        </div>
      </div>

      <div className="mt-4">
        <div className="flex items-center gap-2 text-[11px] font-manrope mb-1.5">
          {level && (
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FCEBE7] dark:bg-[#3B1E19] text-[#A63C2E] dark:text-[#F08272]">
              {t(level)}
            </span>
          )}
          <span className={storage?.level === "ok" ? "text-[#7A8272] dark:text-[#A4AC9B]" : "text-[#A63C2E] dark:text-[#F08272]"}>
            {storage?.remainingFormatted
              ? t("adminDashboard.storageLeft", { amount: storage.remainingFormatted })
              : t("adminDashboard.capacityNotConfigured")}
          </span>
          {percentage != null && (
            <span className="font-semibold text-[#525B4C] dark:text-[#A4AC9B] ml-auto">
              {t("adminDashboard.percentUsed", { n: percentage })}
            </span>
          )}
        </div>
        <div className="w-full bg-[#EAE8DD] dark:bg-[#252E20] h-2.5 rounded-full overflow-hidden">
          {percentage != null ? (
            <div
              className={`${storage?.level === "full" || storage?.level === "critical" ? "bg-[#A63C2E]" : storage?.level === "warning" ? "bg-[#D9A441]" : "bg-[#4E6E48]"} h-full rounded-full transition-all duration-500`}
              style={{ width: `${Math.min(percentage, 100)}%` }}
            />
          ) : (
            <div className="h-full rounded-full bg-gradient-to-r from-[#4E6E48] to-[#D9A441] animate-pulse" />
          )}
        </div>
        {Object.keys(breakdown).length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {Object.entries(breakdown).map(([bucket, bytes]) => (
              <span key={bucket}
                className="text-[10px] font-medium text-[#525B4C] dark:text-[#ECE9DD] bg-[#F3F2EB] dark:bg-[#252E20] px-2 py-0.5 rounded-full font-manrope">
                {bucket}: {fmtBytes(bytes)}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function AdminWorkflowQueueCard() {
  const { t } = useI18n();
  const { data } = useAdminAnalyticsStore();
  const items = data?.workflowQueue ?? [];

  return (
    <div className="bg-white dark:bg-[#182015] rounded-2xl p-5 border border-[#EBE8DC] dark:border-[#283522] shadow-xs font-manrope w-full transition-colors">
      <div className="flex items-center justify-between mb-3">
        <span className="text-[10px] font-bold tracking-wider text-[#7B8573] dark:text-[#A4AC9B] uppercase">
          {t("adminDashboard.workflowQueue")}
        </span>
        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${items.length ? "text-[#B37B19] dark:text-[#E0B85C] bg-[#FAF3E5] dark:bg-[#2E2817]" : "text-[#3E6B39] dark:text-[#7EB574] bg-[#EEF5ED] dark:bg-[#1C2819]"}`}>
          {items.length ? t("adminDashboard.requiresAttention") : t("adminDashboard.allClear")}
        </span>
      </div>

      <div>
        {items.length === 0 ? (
          <div className="flex items-center gap-2.5 text-xs text-[#7A8272] dark:text-[#A4AC9B] p-3 rounded-lg bg-[#FAF9F5] dark:bg-[#20291B] border border-[#F0EFEA] dark:border-[#2A3424] w-full">
            <Inbox className="w-4 h-4 text-[#3E6B39] dark:text-[#7EB574] shrink-0" />
            <span className="font-medium">{t("adminDashboard.queueEmpty")}</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {items.map((it) => (
              <div
                key={it.id}
                className="flex items-center gap-2.5 text-xs text-[#292907] dark:text-[#ECE9DD] p-2.5 rounded-lg bg-[#FAF9F5] dark:bg-[#20291B] border border-[#F0EFEA] dark:border-[#2A3424] hover:bg-[#F3F2EB] dark:hover:bg-[#252E20] transition-colors"
              >
                {it.type === "urgent" && <AlertCircle className="w-4 h-4 text-[#D9A441] shrink-0" />}
                {it.type === "review" && <UserPlus className="w-4 h-4 text-[#436440] dark:text-[#7EB574] shrink-0" />}
                {it.type === "success" && <CheckCircle2 className="w-4 h-4 text-[#3E6B39] dark:text-[#7EB574] shrink-0" />}
                <span className="truncate flex-1 font-medium">{it.title}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#8A9184] dark:text-[#A4AC9B]" />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}