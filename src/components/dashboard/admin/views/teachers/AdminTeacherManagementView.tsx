"use client";

import React, { useEffect, useState } from "react";
import { Search, Download, RefreshCw, UserPlus } from "lucide-react";
import { useAdminTeachersStore } from "@/stores/admin/useAdminTeachersStore";
import { AdminTeacherTable } from "./AdminTeacherTable";
import { AdminTeacherDetailDrawer } from "./AdminTeacherDetailDrawer";
import { InviteTeacherModal } from "./InviteTeacherModal";
import { useI18n, formatNumber } from "@/i18n";

export function AdminTeacherManagementView() {
  const store = useAdminTeachersStore();
  const fetchTeachers = useAdminTeachersStore((s) => s.fetchTeachers);
  const [localSearch, setLocalSearch] = useState(store.searchQuery);
  const { t, language } = useI18n();

  useEffect(() => {
    fetchTeachers(1);
  }, [fetchTeachers]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    store.setSearchQuery(localSearch);
  };

  const handleExportCsv = () => {
    const headers = ["ID", "Name", "Title", "Email", "Phone", "Approved", "Status", "JoinedDate"];
    const rows = store.teachers.map((teacher) => [teacher.id, `"${teacher.name || `${teacher.firstName} ${teacher.lastName}`.trim()}"`, `"${teacher.ordinationTitle || ""}"`, teacher.email, teacher.phone || "", teacher.isApprovedTeacher ? "Approved" : "Pending", teacher.isActive ? "Active" : "Suspended", teacher.createdAt]);
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([[headers.join(","), ...rows.map((r) => r.join(","))].join("\n")], { type: "text/csv;charset=utf-8;" }));
    link.setAttribute("download", `teachers_export_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-5 font-manrope">
      {/* Top Banner Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD]">
              {t("adminTeachers.title")}
            </h2>
            <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-[#E8E6DC] dark:bg-[#2A3624] text-[#292907] dark:text-[#ECE9DD]">
              {store.isLoading && store.totalCount === 0 ? (
                <span className="inline-block w-12 h-3 rounded shimmer align-middle" />
              ) : (
                t("adminTeachers.totalCount", { n: formatNumber(store.totalCount, language) })
              )}
            </span>
          </div>
          <p className="text-xs text-[#7A8272] dark:text-[#9DA694] mt-0.5">
            {t("adminTeachers.subtitle")}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => store.fetchTeachers(store.currentPage)}
            className="p-2 bg-white dark:bg-[#1E271B] border border-[#E0DED4] dark:border-[#2D3A27] text-[#292907] dark:text-[#ECE9DD] rounded-xl text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer shadow-xs"
            title={t("adminTeachers.refreshTitle")}
          >
            <RefreshCw className={`w-4 h-4 ${store.isLoading ? "animate-spin" : ""}`} />
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            className="px-3.5 py-2 bg-white dark:bg-[#1E271B] border border-[#E0DED4] dark:border-[#2D3A27] text-[#292907] dark:text-[#ECE9DD] rounded-xl text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/5 transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <Download className="w-3.5 h-3.5 text-[#7B8272]" />
            {t("adminTeachers.exportCsv")}
          </button>
          <button
            type="button"
            onClick={store.openInvite}
            className="px-3.5 py-2 bg-[#30402C] hover:bg-[#3E5239] text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
          >
            <UserPlus className="w-3.5 h-3.5" />
            {t("adminTeachers.inviteTeacher")}
          </button>
        </div>
      </div>

      {/* Search and Filters Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-2xl bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs">
        <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#7A8272]" />
          <input
            type="text"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder={t("adminTeachers.searchPlaceholder")}
            className="w-full pl-9 pr-4 py-2 bg-[#F6F5F0] dark:bg-[#20291D] border border-[#EBE8DC] dark:border-[#2C3826] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] placeholder:text-[#8D9684] focus:outline-none focus:ring-1 focus:ring-[#283C25]"
          />
        </form>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1 bg-[#F6F5F0] dark:bg-[#20291D] p-1 rounded-xl flex-wrap">
          {([
            { id: "all", label: t("adminTeachers.filters.all") },
            { id: "active", label: t("adminTeachers.filters.active") },
            { id: "pending", label: t("adminTeachers.filters.pendingApproval") },
            { id: "ai_pending", label: t("adminTeachers.filters.aiRequests") },
            { id: "inactive", label: t("adminTeachers.filters.suspended") },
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

      {/* Teachers Table with Shimmer */}
      <AdminTeacherTable
        teachers={store.teachers}
        isLoading={store.isLoading}
        totalCount={store.totalCount}
        currentPage={store.currentPage}
        pageSize={store.pageSize}
        onPageChange={store.setPage}
        onManage={store.openTeacherDrawer}
        onApprove={store.approveTeacher}
        onApproveAi={store.approveTeacherAi}
      />

      {/* Modals & Drawers */}
      <AdminTeacherDetailDrawer
        teacher={store.selectedTeacher}
        isOpen={store.isDrawerOpen}
        onClose={store.closeTeacherDrawer}
        onToggleStatus={store.toggleTeacherStatus}
        onApprove={store.approveTeacher}
        onApproveAi={store.approveTeacherAi}
      />
      <InviteTeacherModal />
    </div>
  );
}
