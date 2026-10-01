"use client";

import React, { useEffect, useState, useCallback } from "react";
import { Search, Download, RefreshCw, UserPlus } from "lucide-react";
import { useAdminAdminsStore } from "@/stores/admin/useAdminAdminsStore";
import { AdminAdminsTable } from "./AdminAdminsTable";
import { AdminAdminsDetailDrawer } from "./AdminAdminsDetailDrawer";
import { InviteAdminModal } from "./InviteAdminModal";
import { useI18n, formatNumber } from "@/i18n";

function rSafe(str: string) {
  return `"${str.replaceAll('"', '""')}"`;
}

export function AdminAdminsManagementView() {
  const store = useAdminAdminsStore();
  const fetchAdmins = useAdminAdminsStore((s) => s.fetchAdmins);
  const [localSearch, setLocalSearch] = useState(store.searchQuery);
  const { t, language } = useI18n();

  useEffect(() => {
    fetchAdmins(1);
  }, [fetchAdmins]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    store.setSearchQuery(localSearch);
  };

  const handleExportCsv = useCallback(() => {
    const headers = ["ID", "Name", "Email", "Phone", "Role", "Status", "JoinedDate"];
    const rows = store.admins.map((a) => [rSafe(a.id), rSafe(a.name || `${a.firstName} ${a.lastName}`.trim()), rSafe(a.email), rSafe(a.phone || ""), a.isSuperuser ? "Super Admin" : "Admin", a.isActive ? "Active" : "Suspended", a.createdAt]);
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([[headers.join(","), ...rows.map((r) => r.join(","))].join("\n")], { type: "text/csv;charset=utf-8;" }));
    link.setAttribute("download", `admins_export_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [store.admins]);

  return (
    <div className="space-y-5 font-manrope">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD]">
              {t("adminAdmins.title")}
            </h2>
            <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-[#E8E6DC] dark:bg-[#2A3624] text-[#292907] dark:text-[#ECE9DD]">
              {store.isLoading && store.totalCount === 0 ? (
                <span className="inline-block w-12 h-3 rounded shimmer align-middle" />
              ) : (
                t("adminAdmins.totalCount", { n: formatNumber(store.totalCount, language) })
              )}
            </span>
          </div>
          <p className="text-xs text-[#7A8272] dark:text-[#9DA694] mt-0.5">
            {t("adminAdmins.subtitle")}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => store.fetchAdmins(store.currentPage)}
            className="p-2 bg-white dark:bg-[#1E271B] border border-[#E0DED4] dark:border-[#2D3A27] text-[#292907] dark:text-[#ECE9DD] rounded-xl text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer shadow-xs"
            title={t("adminAdmins.refreshTitle")}
          >
            <RefreshCw className={`w-4 h-4 ${store.isLoading ? "animate-spin" : ""}`} />
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            className="px-3.5 py-2 bg-white dark:bg-[#1E271B] border border-[#E0DED4] dark:border-[#2D3A27] text-[#292907] dark:text-[#ECE9DD] rounded-xl text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/5 transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <Download className="w-3.5 h-3.5 text-[#7B8272]" />
            {t("adminAdmins.exportCsv")}
          </button>
          <button
            type="button"
            onClick={store.openInvite}
            className="px-3.5 py-2 bg-[#30402C] hover:bg-[#3D5238] text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
          >
            <UserPlus className="w-3.5 h-3.5" />
            {t("adminAdmins.inviteAdmin")}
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
            placeholder={t("adminAdmins.searchPlaceholder")}
            className="w-full pl-9 pr-4 py-2 bg-[#F6F5F0] dark:bg-[#20291D] border border-[#EBE8DC] dark:border-[#2C3826] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] placeholder:text-[#8D9684] focus:outline-none focus:ring-1 focus:ring-[#283C25]"
          />
        </form>

        <div className="flex items-center gap-1 bg-[#F6F5F0] dark:bg-[#20291D] p-1 rounded-xl">
          {([
            { id: "all", label: t("adminAdmins.filters.all") },
            { id: "active", label: t("adminAdmins.filters.active") },
            { id: "inactive", label: t("adminAdmins.filters.suspended") },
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

      {/* Admins Table with Shimmer */}
      <AdminAdminsTable
        admins={store.admins}
        isLoading={store.isLoading}
        totalCount={store.totalCount}
        currentPage={store.currentPage}
        pageSize={store.pageSize}
        onPageChange={store.setPage}
        onManage={store.openDrawer}
      />

      {/* Modals & Drawers */}
      <AdminAdminsDetailDrawer
        adminUser={store.selectedAdmin}
        isOpen={store.isDrawerOpen}
        onClose={store.closeDrawer}
        onToggleStatus={store.toggleStatus}
      />
      <InviteAdminModal />
    </div>
  );
}
