"use client";

import React, { useEffect } from "react";
import { useGemgamiLiveClassesStore } from "@/stores/gemgami/useGemgamiLiveClassesStore";
import { GemgamiLiveClassFilter } from "@/types/gemgami/liveClasses";
import { LiveClassCard } from "./LiveClassCard";
import { useI18n } from "@/i18n";
import { cn } from "@/lib/utils";
import { Search, VideoOff, Radio, Clock, CheckCircle2, AlertCircle } from "lucide-react";

export function LiveClassesList() {
  const { t } = useI18n();
  const items = useGemgamiLiveClassesStore((s) => s.items);
  const isLoading = useGemgamiLiveClassesStore((s) => s.isLoading);
  const filter = useGemgamiLiveClassesStore((s) => s.filter);
  const searchQuery = useGemgamiLiveClassesStore((s) => s.searchQuery);
  const counts = useGemgamiLiveClassesStore((s) => s.counts);
  const fetchLiveClasses = useGemgamiLiveClassesStore((s) => s.fetchLiveClasses);
  const setFilter = useGemgamiLiveClassesStore((s) => s.setFilter);
  const setSearchQuery = useGemgamiLiveClassesStore((s) => s.setSearchQuery);

  useEffect(() => {
    fetchLiveClasses();
  }, [fetchLiveClasses]);

  const tabs: { key: GemgamiLiveClassFilter; label: string; count: number }[] = [
    { key: "all", label: t("gemgamiLiveClasses.tabAll"), count: counts.all },
    { key: "pending", label: t("gemgamiLiveClasses.tabPending"), count: counts.pending },
    { key: "live", label: t("gemgamiLiveClasses.tabLive"), count: counts.live },
    { key: "upcoming", label: t("gemgamiLiveClasses.tabUpcoming"), count: counts.upcoming },
    { key: "approved", label: t("gemgamiLiveClasses.tabApproved"), count: counts.approved },
  ];

  return (
    <div className="space-y-6">
      {/* KPI Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
        <div className="p-4 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-amber-600 dark:text-amber-400">
            <span className="text-xs font-semibold text-[#77796E] dark:text-[#A8AB9D]">{t("gemgamiLiveClasses.kpiPending")}</span>
            <AlertCircle className="w-4 h-4" />
          </div>
          <p className="text-2xl font-bold font-bricolage text-[#292907] dark:text-[#ECE9DD]">{counts.pending}</p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-red-600 dark:text-red-400">
            <span className="text-xs font-semibold text-[#77796E] dark:text-[#A8AB9D]">{t("gemgamiLiveClasses.kpiLive")}</span>
            <Radio className="w-4 h-4 animate-pulse" />
          </div>
          <p className="text-2xl font-bold font-bricolage text-[#292907] dark:text-[#ECE9DD]">{counts.live}</p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-blue-600 dark:text-blue-400">
            <span className="text-xs font-semibold text-[#77796E] dark:text-[#A8AB9D]">{t("gemgamiLiveClasses.kpiUpcoming")}</span>
            <Clock className="w-4 h-4" />
          </div>
          <p className="text-2xl font-bold font-bricolage text-[#292907] dark:text-[#ECE9DD]">{counts.upcoming}</p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-emerald-600 dark:text-emerald-400">
            <span className="text-xs font-semibold text-[#77796E] dark:text-[#A8AB9D]">{t("gemgamiLiveClasses.kpiCleared")}</span>
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <p className="text-2xl font-bold font-bricolage text-[#292907] dark:text-[#ECE9DD]">{counts.approved}</p>
        </div>
      </div>

      {/* Controls: Tabs & search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {tabs.map((tab) => {
            const isActive = filter === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setFilter(tab.key)}
                className={cn(
                  "px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5",
                  isActive
                    ? "bg-[#30402C] text-white shadow-xs"
                    : "bg-white dark:bg-[#1A2318] text-[#77796E] dark:text-[#A8AB9D] hover:bg-black/5 border border-[#E8E6DC] dark:border-[#2A2F22]"
                )}
              >
                <span>{tab.label}</span>
                <span
                  className={cn(
                    "px-1.5 py-0.2 rounded-full text-[10px] font-bold",
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-[#FAF9F5] dark:bg-[#202B1E] text-[#77796E] dark:text-[#A8AB9D]"
                  )}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative min-w-[260px]">
          <Search className="w-4 h-4 text-[#77796E] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t("gemgamiLiveClasses.searchPlaceholder")}
            className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] bg-white dark:bg-[#1A2318] text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-2 focus:ring-[#30402C]"
          />
        </div>
      </div>

      {/* Grid of live classes / loading skeletons */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="p-5 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] space-y-3 animate-pulse"
            >
              <div className="h-4 w-20 bg-black/5 dark:bg-white/5 rounded-full" />
              <div className="h-5 w-3/4 bg-black/5 dark:bg-white/5 rounded" />
              <div className="h-3.5 w-full bg-black/5 dark:bg-white/5 rounded" />
              <div className="h-10 w-full bg-black/5 dark:bg-white/5 rounded-xl mt-4" />
            </div>
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="py-16 text-center rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] p-8 space-y-2">
          <VideoOff className="w-8 h-8 text-[#77796E] mx-auto opacity-50" />
          <p className="text-xs text-[#77796E] dark:text-[#A8AB9D] font-medium">
            {t("gemgamiLiveClasses.emptyState")}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item) => (
            <LiveClassCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
