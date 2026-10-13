"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useGemgamiAnalyticsStore } from "@/stores/gemgami/useGemgamiAnalyticsStore";
import { AuditActionType } from "@/types/gemgami/analytics";
import { useI18n } from "@/i18n";
import { Search, ShieldCheck, Copy, Check, Filter } from "lucide-react";
import { toast } from "sonner";

export function AuditTrailTable() {
  const { t } = useI18n();
  const auditItems = useGemgamiAnalyticsStore((s) => s.auditItems);
  const isLoading = useGemgamiAnalyticsStore((s) => s.isLoadingAudit);
  const auditActionFilter = useGemgamiAnalyticsStore((s) => s.auditActionFilter);
  const auditSearchQuery = useGemgamiAnalyticsStore((s) => s.auditSearchQuery);
  const fetchAuditTrail = useGemgamiAnalyticsStore((s) => s.fetchAuditTrail);
  const setAuditActionFilter = useGemgamiAnalyticsStore((s) => s.setAuditActionFilter);
  const setAuditSearchQuery = useGemgamiAnalyticsStore((s) => s.setAuditSearchQuery);

  const [copiedHash, setCopiedHash] = useState<string | null>(null);

  useEffect(() => {
    fetchAuditTrail();
  }, [fetchAuditTrail]);

  const copySignature = (hash: string) => {
    navigator.clipboard.writeText(hash);
    setCopiedHash(hash);
    toast.success(t("gemgamiAudit.copySealSuccess"));
    setTimeout(() => setCopiedHash(null), 2000);
  };

  const getActionBadge = (action: AuditActionType) => {
    switch (action) {
      case "approved":
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200">{t("gemgamiAudit.statusApproved")}</span>;
      case "revision_requested":
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border border-amber-200">{t("gemgamiAudit.statusRevision")}</span>;
      case "locked":
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-400 border border-red-200">{t("gemgamiAudit.statusLocked")}</span>;
      default:
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300">{action}</span>;
    }
  };

  return (
    <div className="p-5 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-xs space-y-4">
      {/* Controls row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-[#77796E]" />
          <select
            value={auditActionFilter}
            onChange={(e) => setAuditActionFilter(e.target.value)}
            className="text-xs p-1.5 rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] bg-[#FAF9F5] dark:bg-[#202B1E] text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-1 focus:ring-[#30402C]"
          >
            <option value="all">{t("gemgamiAudit.filterAll")}</option>
            <option value="approved">{t("gemgamiAudit.filterApproved")}</option>
            <option value="revision_requested">{t("gemgamiAudit.filterRevision")}</option>
            <option value="locked">{t("gemgamiAudit.filterLocked")}</option>
          </select>
        </div>

        <div className="relative min-w-[260px]">
          <Search className="w-4 h-4 text-[#77796E] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={auditSearchQuery}
            onChange={(e) => setAuditSearchQuery(e.target.value)}
            placeholder={t("gemgamiAudit.searchPlaceholder")}
            className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] bg-[#FAF9F5] dark:bg-[#202B1E] text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-1 focus:ring-[#30402C]"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-[#E8E6DC] dark:border-[#2A2F22] text-[#77796E] dark:text-[#A8AB9D] text-[11px]">
              <th className="pb-3 font-semibold">{t("gemgamiAudit.colContent")}</th>
              <th className="pb-3 font-semibold">{t("gemgamiAudit.colAction")}</th>
              <th className="pb-3 font-semibold">{t("gemgamiAudit.colReviewer")}</th>
              <th className="pb-3 font-semibold">{t("gemgamiAudit.colSignature")}</th>
              <th className="pb-3 font-semibold">{t("gemgamiAudit.colDate")}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E8E6DC]/60 dark:divide-[#2A2F22]">
            {isLoading ? (
              <tr>
                <td colSpan={5} className="py-8 text-center text-xs text-[#77796E]">
                  {t("gemgamiAnalytics.loading")}
                </td>
              </tr>
            ) : auditItems.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-8 text-center text-xs text-[#77796E]">
                  {t("gemgamiAudit.emptyAudit")}
                </td>
              </tr>
            ) : (
              auditItems.map((row) => (
                <tr key={row.id} className="hover:bg-[#FAF9F5] dark:hover:bg-[#202B1E]/40 transition-colors">
                  <td className="py-3.5 pr-3">
                    <p className="font-bold text-[#292907] dark:text-[#ECE9DD]">{row.contentTitle}</p>
                    <span className="text-[10px] text-[#77796E] dark:text-[#A8AB9D]">{row.contentType}</span>
                  </td>
                  <td className="py-3.5 pr-3">{getActionBadge(row.action)}</td>
                  <td className="py-3.5 pr-3">
                    <div className="flex items-center gap-2">
                      {row.reviewerAvatar ? (
                        <Image
                          src={row.reviewerAvatar}
                          alt={row.reviewerName}
                          width={24}
                          height={24}
                          unoptimized
                          className="w-6 h-6 rounded-full object-cover border border-[#E8E6DC] dark:border-[#2A2F22]"
                        />
                      ) : (
                        <div className="w-6 h-6 rounded-full bg-[#FAF9F5] dark:bg-[#202B1E] text-[10px] font-bold text-[#30402C] flex items-center justify-center border border-[#E8E6DC]">
                          {row.reviewerName.charAt(0)}
                        </div>
                      )}
                      <div>
                        <p className="font-medium text-[#292907] dark:text-[#ECE9DD]">{row.reviewerName}</p>
                        <p className="text-[9px] text-[#77796E] dark:text-[#A8AB9D]">{row.reviewerRole}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 pr-3">
                    <button
                      onClick={() => copySignature(row.digitalSignature)}
                      className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-[#FAF9F5] dark:bg-[#202B1E] border border-[#E8E6DC] dark:border-[#2A2F22] font-mono text-[10px] text-[#556B3A] dark:text-[#D9A441] hover:bg-black/5 transition-colors group"
                    >
                      <ShieldCheck className="w-3 h-3 text-emerald-600 shrink-0" />
                      <span className="truncate max-w-[120px]">{row.digitalSignature}</span>
                      {copiedHash === row.digitalSignature ? (
                        <Check className="w-3 h-3 text-emerald-600" />
                      ) : (
                        <Copy className="w-3 h-3 text-[#77796E] opacity-0 group-hover:opacity-100" />
                      )}
                    </button>
                  </td>
                  <td className="py-3.5 text-[#77796E] dark:text-[#A8AB9D] text-[11px]">
                    {new Date(row.timestamp).toLocaleString(undefined, {
                      month: "short",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
