"use client";

import React, { useEffect, useState } from "react";
import { Search, Download, RefreshCw, UserPlus } from "lucide-react";
import { useAdminGemgamiStore } from "@/stores/admin/useAdminGemgamiStore";
import { AdminGemgamiTable } from "./AdminGemgamiTable";
import { AdminGemgamiDetailDrawer } from "./AdminGemgamiDetailDrawer";
import { InviteGemgamiModal } from "./InviteGemgamiModal";
import { useI18n, formatNumber } from "@/i18n";

export function AdminGemgamiManagementView() {
  const store = useAdminGemgamiStore();
  const fetchReviewers = useAdminGemgamiStore((s) => s.fetchReviewers);
  const [localSearch, setLocalSearch] = useState(store.searchQuery);
  const { t, language } = useI18n();

  useEffect(() => {
    fetchReviewers(1);
  }, [fetchReviewers]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    store.setSearchQuery(localSearch);
  };

  const handleExportCsv = () => {
    const headers = ["ID", "Name", "Title", "Email", "Phone", "Status", "JoinedDate"];
    const rows = store.reviewers.map((r) => [r.id, `"${r.name || `${r.firstName} ${r.lastName}`.trim()}"`, `"${r.ordinationTitle || ""}"`, r.email, r.phone || "", r.isActive ? "Active" : "Suspended", r.createdAt]);
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([[headers.join(","), ...rows.map((r) => r.join(","))].join("\n")], { type: "text/csv;charset=utf-8;" }));
    link.setAttribute("download", `gemgami_export_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-5 font-manrope">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD]">
              {t("adminGemgami.title")}
            </h2>
            <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-[#E8E6DC] dark:bg-[#2A3624] text-[#292907] dark:text-[#ECE9DD]">
              {store.isLoading && store.totalCount === 0 ? (
                <span className="inline-block w-12 h-3 rounded shimmer align-middle" />
              ) : (
                t("adminGemgami.totalCount", { n: formatNumber(store.totalCount, language) })
              )}
            </span>
          </div>
          <p className="text-xs text-[#7A8272] dark:text-[#9DA694] mt-0.5">
            {t("adminGemgami.subtitle")}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => store.fetchReviewers(store.currentPage)}
            className="p-2 bg-white dark:bg-[#1E271B] border border-[#E0DED4] dark:border-[#2D3A27] text-[#292907] dark:text-[#ECE9DD] rounded-xl text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer shadow-xs"
            title={t("adminGemgami.refreshTitle")}
          >
            <RefreshCw className={`w-4 h-4 ${store.isLoading ? "animate-spin" : ""}`} />
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            className="px-3.5 py-2 bg-white dark:bg-[#1E271B] border border-[#E0DED4] dark:border-[#2D3A27] text-[#292907] dark:text-[#ECE9DD] rounded-xl text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/5 transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <Download className="w-3.5 h-3.5 text-[#7B8272]" />
            {t("adminGemgami.exportCsv")}
          </button>
          <button
            type="button"
            onClick={store.openInvite}
            className="px-3.5 py-2 bg-[#936417] hover:bg-[#A8741C] text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
          >
            <UserPlus className="w-3.5 h-3.5" />
            {t("adminGemgami.inviteReviewer")}
          </button>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-2xl bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs">
        <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#7A8272]" />
          <input
            type="text"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder={t("adminGemgami.searchPlaceholder")}
            className="w-full pl-9 pr-4 py-2 bg-[#F6F5F0] dark:bg-[#20291D] border border-[#EBE8DC] dark:border-[#2C3826] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] placeholder:text-[#8D9684] focus:outline-none focus:ring-1 focus:ring-[#283C25]"
          />
        </form>

        <div className="flex items-center gap-1 bg-[#F6F5F0] dark:bg-[#20291D] p-1 rounded-xl">
          {([
            { id: "all", label: t("adminGemgami.filters.all") },
            { id: "active", label: t("adminStatus.active") },
            { id: "inactive", label: t("adminStatus.suspended") },
          ] as const).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => store.setStatusFilter(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                store.statusFilter === tab.id
                  ? "bg-white dark:bg-[#293B26] text-[#1E281C] dark:text-[#ECE9DD] shadow-xs"
                  : "text-[#7A8272] dark:text-[#9DA694] hover:text-[#1E281C] dark:hover:text-[#ECE9DD]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Reviewers Table with Shimmer */}
      <AdminGemgamiTable
        reviewers={store.reviewers}
        isLoading={store.isLoading}
        totalCount={store.totalCount}
        currentPage={store.currentPage}
        pageSize={store.pageSize}
        onPageChange={store.setPage}
        onManage={store.openDrawer}
      />

      {/* Modals & Drawers */}
      <AdminGemgamiDetailDrawer
        reviewer={store.selectedReviewer}
        isOpen={store.isDrawerOpen}
        onClose={store.closeDrawer}
        onToggleStatus={store.toggleStatus}
      />
      <InviteGemgamiModal />
    </div>
  );
}
