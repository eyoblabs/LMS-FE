"use client";

import React from "react";
import { GemgamiThroughputPoint } from "@/types/gemgami/analytics";
import { useI18n } from "@/i18n";
import { BarChart3 } from "lucide-react";

interface GemgamiTurnaroundChartProps {
  data: GemgamiThroughputPoint[];
  avgHours: number;
  clearanceRate: number;
}

export function GemgamiTurnaroundChart({
  data,
  avgHours,
  clearanceRate,
}: GemgamiTurnaroundChartProps) {
  const { t } = useI18n();

  const maxVal = Math.max(
    ...data.map((d) => d.approved + d.needsRevision + d.rejected),
    20
  );

  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-xs space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-[#FAF9F5] dark:bg-[#202B1E] border border-[#E8E6DC] dark:border-[#2A2F22] text-[#30402C] dark:text-[#D9A441]">
            <BarChart3 className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#292907] dark:text-[#ECE9DD]">
              {t("gemgamiAnalytics.throughputTitle")}
            </h3>
            <p className="text-[11px] text-[#77796E] dark:text-[#A8AB9D]">
              {t("gemgamiAnalytics.throughputSubtitle")}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <div>
            <span className="text-[10px] text-[#77796E] dark:text-[#A8AB9D] block">
              {t("gemgamiAnalytics.kpiAvgTurnaround")}
            </span>
            <span className="font-bold text-[#292907] dark:text-[#ECE9DD]">{avgHours}h</span>
          </div>
          <div className="h-6 w-px bg-[#E8E6DC] dark:bg-[#2A2F22]" />
          <div>
            <span className="text-[10px] text-[#77796E] dark:text-[#A8AB9D] block">
              {t("gemgamiAnalytics.kpiClearanceRate")}
            </span>
            <span className="font-bold text-emerald-600 dark:text-emerald-400">{clearanceRate}%</span>
          </div>
        </div>
      </div>

      {/* Bar Chart Representation */}
      <div className="space-y-2">
        <div className="h-48 flex items-end gap-3 sm:gap-6 pt-6 pb-2 border-b border-[#E8E6DC]/70 dark:border-[#2A2F22]">
          {data.map((pt) => {
            const total = pt.approved + pt.needsRevision + pt.rejected;
            const heightPct = Math.round((total / maxVal) * 100);

            return (
              <div key={pt.date} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                <span className="text-[10px] font-bold text-[#77796E] dark:text-[#A8AB9D] opacity-0 group-hover:opacity-100 transition-opacity">
                  {total}
                </span>
                <div
                  className="w-full max-w-[28px] rounded-t-lg bg-[#30402C] hover:bg-[#40572D] transition-all relative overflow-hidden flex flex-col justify-end"
                  style={{ height: `${Math.max(heightPct, 8)}%` }}
                >
                  {/* Internal segments */}
                  <div
                    className="w-full bg-[#D9A441]"
                    style={{ height: `${(pt.needsRevision / Math.max(total, 1)) * 100}%` }}
                  />
                  <div
                    className="w-full bg-red-500"
                    style={{ height: `${(pt.rejected / Math.max(total, 1)) * 100}%` }}
                  />
                </div>
                <span className="text-[10px] font-semibold text-[#77796E] dark:text-[#A8AB9D] whitespace-nowrap">
                  {pt.date}
                </span>
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-5 pt-2 text-[11px] text-[#77796E] dark:text-[#A8AB9D]">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#30402C]" /> {t("gemgamiWorkflow.colApproved")}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#D9A441]" /> {t("gemgamiWorkflow.colNeedsRevision")}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-red-500" /> {t("gemgamiWorkflow.colRejected")}
          </span>
        </div>
      </div>
    </div>
  );
}
