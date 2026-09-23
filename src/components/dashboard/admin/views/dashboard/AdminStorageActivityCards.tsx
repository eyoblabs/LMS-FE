"use client";

import React from "react";
import { ArrowUpRight, AlertCircle, CheckCircle2, UserPlus, Inbox, RefreshCw } from "lucide-react";
import { useAdminAnalyticsStore } from "@/stores/admin/useAdminAnalyticsStore";
import { useAdminUIStore } from "@/stores/admin/useAdminUIStore";

const fmtBytes = (n: number) => {
  const units = ["B", "KB", "MB", "GB", "TB"];
  let size = n;
  for (const unit of units) {
    if (size < 1024 || unit === "TB") return `${size.toFixed(unit === "B" ? 0 : 1)} ${unit}`;
    size /= 1024;
  }
  return `${n} B`;
};

const LEVEL_META = {
  ok: { bar: "bg-[#4E6E48]", text: "text-[#7A8272]", badge: null as string | null },
  warning: { bar: "bg-[#D9A441]", text: "text-[#9E731C]", badge: "Low space" },
  critical: { bar: "bg-[#B05517]", text: "text-[#A63C2E]", badge: "Very low space" },
  full: { bar: "bg-[#A63C2E]", text: "text-[#A63C2E]", badge: "Storage full" },
} as const;

export function AdminStorageCard() {
  const { data, fetchAnalytics, isLoading } = useAdminAnalyticsStore();
  const storage = data?.storage;
  const percentage = storage?.percentage ?? null;
  const breakdown = storage?.breakdown ?? {};
  const level = LEVEL_META[storage?.level ?? "ok"];
  const setSection = useAdminUIStore((s) => s.setSection);
  const setSettingsTab = useAdminUIStore((s) => s.setSettingsTab);
  const goToSettingsStorage = () => {
    setSettingsTab("storage");
    setSection("settings");
  };

  return (
    <div className="bg-white rounded-2xl p-5 border border-[#EBE8DC] shadow-xs flex flex-col justify-between">
      <div className="flex items-start justify-between">
        <div>
          <span className="text-[10px] font-bold tracking-wider text-[#7B8573] uppercase font-manrope">STORAGE</span>
          <div className="mt-1">
            <span className="text-xl font-bold font-bricolage text-[#1E281C]">{storage?.usedFormatted ?? "—"}</span>
            {storage?.totalFormatted && <span className="text-xs text-[#7A8272] ml-1.5 font-manrope">of {storage.totalFormatted}</span>}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button type="button" aria-label="Refresh storage stats" onClick={() => fetchAnalytics(true)}
            className="w-7 h-7 rounded-lg border border-[#E5E2D6] flex items-center justify-center text-[#525B4C] hover:bg-[#F3F2EB] transition-colors cursor-pointer">
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
          </button>
          {storage?.manageUrl ? (
            <a href={storage.manageUrl} target="_blank" rel="noopener noreferrer"
              className="px-3 py-1.5 bg-[#243624] text-white rounded-lg text-xs font-semibold hover:bg-[#1A281A] transition-colors flex items-center gap-1 cursor-pointer">
              Manage storage →
            </a>
          ) : (
            <button type="button" onClick={goToSettingsStorage}
              className="px-3 py-1.5 bg-[#243624] text-white rounded-lg text-xs font-semibold hover:bg-[#1A281A] transition-colors flex items-center gap-1 cursor-pointer">
              Manage storage →
            </button>
          )}
        </div>
      </div>

      <div className="mt-4">
        <div className="flex items-center gap-2 text-[11px] font-manrope mb-1.5">
          {level.badge && (
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FCEBE7] text-[#A63C2E]">{level.badge}</span>
          )}
          <span className={level.text}>
            {storage?.remainingFormatted ? `${storage.remainingFormatted} left` : "Capacity not configured"}
          </span>
          {percentage != null && <span className="font-semibold text-[#525B4C] ml-auto">{percentage}% used</span>}
        </div>
        <div className="w-full bg-[#EAE8DD] h-2.5 rounded-full overflow-hidden">
          {percentage != null ? (
            <div className={`${level.bar} h-full rounded-full transition-all duration-500`} style={{ width: `${Math.min(percentage, 100)}%` }} />
          ) : (
            <div className="h-full rounded-full bg-gradient-to-r from-[#4E6E48] to-[#D9A441] animate-pulse" />
          )}
        </div>
        {Object.keys(breakdown).length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {Object.entries(breakdown).map(([bucket, bytes]) => (
              <span key={bucket}
                className="text-[10px] font-medium text-[#525B4C] bg-[#F3F2EB] px-2 py-0.5 rounded-full font-manrope">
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
  const { data } = useAdminAnalyticsStore();
  const items = data?.workflowQueue ?? [];

  return (
    <div className="bg-white rounded-2xl p-5 border border-[#EBE8DC] shadow-xs font-manrope">
      <div className="flex items-center justify-between mb-3">
        <span className="text-[10px] font-bold tracking-wider text-[#7B8573] uppercase">WORKFLOW QUEUE</span>
        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${items.length ? "text-[#B37B19] bg-[#FAF3E5]" : "text-[#3E6B39] bg-[#EEF5ED]"}`}>
          {items.length ? "Requires attention" : "All clear"}
        </span>
      </div>

      <div className="space-y-2.5">
        {items.length === 0 ? (
          <div className="flex items-center gap-2.5 text-xs text-[#7A8272] p-3 rounded-lg bg-[#FAF9F5] border border-[#F0EFEA]">
            <Inbox className="w-4 h-4 text-[#3E6B39] shrink-0" />
            <span className="font-medium">Nothing pending — queue is empty.</span>
          </div>
        ) : (
          items.map((it) => (
            <div key={it.id}
              className="flex items-center gap-2.5 text-xs text-[#292907] p-2 rounded-lg bg-[#FAF9F5] border border-[#F0EFEA]">
              {it.type === "urgent" && <AlertCircle className="w-4 h-4 text-[#D9A441] shrink-0" />}
              {it.type === "review" && <UserPlus className="w-4 h-4 text-[#436440] shrink-0" />}
              {it.type === "success" && <CheckCircle2 className="w-4 h-4 text-[#3E6B39] shrink-0" />}
              <span className="truncate flex-1 font-medium">{it.title}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#8A9184]" />
            </div>
          ))
        )}
      </div>
    </div>
  );
}