"use client";

import React, { useEffect, useState } from "react";
import { Search, Download, RefreshCw } from "lucide-react";
import { useAdminStudentsStore } from "@/stores/admin/useAdminStudentsStore";
import { useI18n, formatNumber, type TranslationKey } from "@/i18n";
import { AdminStudentTable } from "./AdminStudentTable";
import { AdminStudentDetailDrawer } from "./AdminStudentDetailDrawer";
import { PortalPrintButton } from "@/components/shared/PortalPrintButton";

/** Tab ids stay stable so filtering never depends on translated text. */
const STATUS_TABS = ["all", "active", "inactive"] as const;
type StatusTab = (typeof STATUS_TABS)[number];

const TAB_LABEL_KEY: Record<StatusTab, TranslationKey> = {
  all: "adminUsers.tabAllStudents",
  active: "adminStatus.active",
  inactive: "adminStatus.suspended",
};

export function AdminStudentManagementView() {
  const { t, language } = useI18n();
  const {
    students,
    totalCount,
    currentPage,
    pageSize,
    isLoading,
    searchQuery,
    statusFilter,
    selectedStudent,
    isDrawerOpen,
    fetchStudents,
    setSearchQuery,
    setStatusFilter,
    setPage,
    openStudentDrawer,
    closeStudentDrawer,
    toggleStudentStatus,
  } = useAdminStudentsStore();

  const [localSearch, setLocalSearch] = useState(searchQuery);

  useEffect(() => {
    fetchStudents(1);
  }, [fetchStudents]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(localSearch);
  };

  const handleExportCsv = () => {
    const headers = ["ID", "Name", "Email", "Phone", "Status", "JoinedDate"];
    const rows = students.map((s) => [s.id, `"${s.name || `${s.firstName} ${s.lastName}`.trim()}"`, s.email, s.phone || "", s.isActive ? "Active" : "Suspended", s.createdAt]);
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([[headers.join(","), ...rows.map((r) => r.join(","))].join("\n")], { type: "text/csv;charset=utf-8;" }));
    link.setAttribute("download", `students_export_${Date.now()}.csv`);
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
              {t("adminUsers.studentsTitle")}
            </h2>
            <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-[#E8E6DC] dark:bg-[#2A3624] text-[#292907] dark:text-[#ECE9DD]">
              {isLoading && totalCount === 0 ? (
                <span className="inline-block w-12 h-3 rounded shimmer align-middle" />
              ) : (
                t("adminUsers.totalBadge", { n: formatNumber(totalCount, language) })
              )}
            </span>
          </div>
          <p className="text-xs text-[#7A8272] dark:text-[#9DA694] mt-0.5">
            {t("adminUsers.studentsSubtitle")}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => fetchStudents(currentPage)}
            className="p-2 bg-white dark:bg-[#1E271B] border border-[#E0DED4] dark:border-[#2D3A27] text-[#292907] dark:text-[#ECE9DD] rounded-xl text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer shadow-xs"
            title={t("adminUsers.refreshRecords", { entity: t("adminNav.students") })}
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
          </button>
          <PortalPrintButton label={t("simplePrint.printRoster")} />
          <button
            type="button"
            onClick={handleExportCsv}
            className="no-print px-3.5 py-2 bg-white dark:bg-[#1E271B] border border-[#E0DED4] dark:border-[#2D3A27] text-[#292907] dark:text-[#ECE9DD] rounded-xl text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/5 transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <Download className="w-3.5 h-3.5 text-[#7B8272]" />
            {t("adminCommon.exportCsv")}
          </button>
        </div>
      </div>

      {/* Search and Filters Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-2xl bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs">
        {/* Search input */}
        <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#7A8272]" />
          <input
            type="text"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder={t("adminUsers.searchStudents")}
            className="w-full pl-9 pr-4 py-2 bg-[#F6F5F0] dark:bg-[#20291D] border border-[#EBE8DC] dark:border-[#2C3826] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] placeholder:text-[#8D9684] focus:outline-none focus:ring-1 focus:ring-[#283C25]"
          />
        </form>

        {/* Status Tabs */}
        <div className="flex items-center gap-1 bg-[#F6F5F0] dark:bg-[#20291D] p-1 rounded-xl">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                statusFilter === tab
                  ? "bg-white dark:bg-[#293B26] text-[#1E281C] dark:text-[#ECE9DD] shadow-xs"
                  : "text-[#7A8272] dark:text-[#9DA694] hover:text-[#1E281C] dark:hover:text-[#ECE9DD]"
              }`}
            >
              {t(TAB_LABEL_KEY[tab])}
            </button>
          ))}
        </div>
      </div>

      {/* Students Data Table */}
      <AdminStudentTable
        students={students}
        isLoading={isLoading}
        totalCount={totalCount}
        currentPage={currentPage}
        pageSize={pageSize}
        onPageChange={setPage}
        onManage={openStudentDrawer}
      />

      {/* Slide-In Detail Drawer with Blur */}
      <AdminStudentDetailDrawer
        student={selectedStudent}
        isOpen={isDrawerOpen}
        onClose={closeStudentDrawer}
        onToggleStatus={toggleStudentStatus}
      />
    </div>
  );
}
