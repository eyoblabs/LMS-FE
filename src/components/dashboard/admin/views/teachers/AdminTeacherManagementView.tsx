"use client";

import React, { useEffect, useState } from "react";
import { Search, Download, RefreshCw, UserPlus } from "lucide-react";
import { useAdminTeachersStore } from "@/stores/admin/useAdminTeachersStore";
import { AdminTeacherTable } from "./AdminTeacherTable";
import { AdminTeacherDetailDrawer } from "./AdminTeacherDetailDrawer";
import { InviteTeacherModal } from "./InviteTeacherModal";

export function AdminTeacherManagementView() {
  const store = useAdminTeachersStore();
  const fetchTeachers = useAdminTeachersStore((s) => s.fetchTeachers);
  const [localSearch, setLocalSearch] = useState(store.searchQuery);

  useEffect(() => {
    fetchTeachers(1);
  }, [fetchTeachers]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    store.setSearchQuery(localSearch);
  };

  const handleExportCsv = () => {
    const headers = ["ID", "Name", "Title", "Email", "Phone", "Approved", "Status", "JoinedDate"];
    const rows = store.teachers.map((t) => [t.id, `"${t.name || `${t.firstName} ${t.lastName}`.trim()}"`, `"${t.ordinationTitle || ""}"`, t.email, t.phone || "", t.isApprovedTeacher ? "Approved" : "Pending", t.isActive ? "Active" : "Suspended", t.createdAt]);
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
              Teachers Management
            </h2>
            <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-[#E8E6DC] dark:bg-[#2A3624] text-[#292907] dark:text-[#ECE9DD]">
              {store.isLoading && store.totalCount === 0 ? (
                <span className="inline-block w-12 h-3 rounded shimmer align-middle" />
              ) : (
                `${store.totalCount} Total`
              )}
            </span>
          </div>
          <p className="text-xs text-[#7A8272] dark:text-[#9DA694] mt-0.5">
            Faculty directory, teaching accreditations, instructor profiles, and governance controls.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => store.fetchTeachers(store.currentPage)}
            className="p-2 bg-white dark:bg-[#1E271B] border border-[#E0DED4] dark:border-[#2D3A27] text-[#292907] dark:text-[#ECE9DD] rounded-xl text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer shadow-xs"
            title="Refresh teacher records"
          >
            <RefreshCw className={`w-4 h-4 ${store.isLoading ? "animate-spin" : ""}`} />
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            className="px-3.5 py-2 bg-white dark:bg-[#1E271B] border border-[#E0DED4] dark:border-[#2D3A27] text-[#292907] dark:text-[#ECE9DD] rounded-xl text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/5 transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <Download className="w-3.5 h-3.5 text-[#7B8272]" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={store.openInvite}
            className="px-3.5 py-2 bg-[#30402C] hover:bg-[#3E5239] text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
          >
            <UserPlus className="w-3.5 h-3.5" />
            Invite Teacher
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
            placeholder="Search teachers by name, ordination, email..."
            className="w-full pl-9 pr-4 py-2 bg-[#F6F5F0] dark:bg-[#20291D] border border-[#EBE8DC] dark:border-[#2C3826] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] placeholder:text-[#8D9684] focus:outline-none focus:ring-1 focus:ring-[#283C25]"
          />
        </form>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1 bg-[#F6F5F0] dark:bg-[#20291D] p-1 rounded-xl flex-wrap">
          {([
            { id: "all", label: "All Teachers" },
            { id: "active", label: "Active" },
            { id: "pending", label: "Pending Approval" },
            { id: "ai_pending", label: "AI Requests" },
            { id: "inactive", label: "Suspended" },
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
