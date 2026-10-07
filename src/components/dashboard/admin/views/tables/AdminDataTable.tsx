"use client";

import React, { useState } from "react";
import { Download } from "lucide-react";
import { AdminTableRecord } from "@/types/admin";
import { useAdminUIStore } from "@/stores/admin/useAdminUIStore";
import { useI18n } from "@/i18n";
import { AdminTableRow } from "./AdminTableRow";
import { AdminTablePagination } from "./AdminTablePagination";

interface AdminDataTableProps {
  title: string;
  subtitle: string;
  records: AdminTableRecord[];
}

const TABS = ["All", "Active", "Pending"] as const;
type TableTab = (typeof TABS)[number];

const TAB_LABEL_KEY = {
  All: "adminTables.tabAll",
  Active: "adminTables.tabActive",
  Pending: "adminTables.tabPending",
} as const;

export function AdminDataTable({ title, subtitle, records }: AdminDataTableProps) {
  const [activeTab, setActiveTab] = useState<TableTab>("All");
  const { t } = useI18n();
  const { searchQuery } = useAdminUIStore();

  const filteredRecords = records.filter((r) => {
    if (activeTab === "Active" && r.status !== "Active") return false;
    if (activeTab === "Pending" && r.status !== "Pending") return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        r.name.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.role.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleExportCsv = () => {
    if (filteredRecords.length === 0) return;
    const headers = ["Name", "Email", "Role", "Status", "Last Activity"];
    const rows = filteredRecords.map((r) => [
      `"${r.name.replace(/"/g, '""')}"`,
      `"${r.email.replace(/"/g, '""')}"`,
      `"${r.role}"`,
      `"${r.status}"`,
      `"${r.lastActivity}"`,
    ]);
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${title.toLowerCase()}-export.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-5 font-manrope">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold font-bricolage text-[#1E281C] capitalize">{title}</h2>
          <p className="text-xs text-[#7A8272]">{subtitle}</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-[#EBE8DC] shadow-xs overflow-hidden">
        <div className="p-4 border-b border-[#F0EFEA] flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 bg-[#F6F5F0] p-1 rounded-xl">
            {TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === tab ? "bg-white text-[#1E281C] shadow-xs" : "text-[#7A8272] hover:text-[#1E281C]"
                }`}
              >
                {t(TAB_LABEL_KEY[tab])}
              </button>
            ))}
          </div>

          {filteredRecords.length > 0 && (
            <button
              type="button"
              onClick={handleExportCsv}
              className="px-3 py-1.5 bg-white border border-[#E0DED4] rounded-lg text-xs font-semibold text-[#292907] hover:bg-black/5 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#7B8272]" />
              {t("adminCommon.exportCsv")}
            </button>
          )}
        </div>

        {filteredRecords.length === 0 ? (
          <div className="py-12 text-center text-xs text-[#7A8272]">
            No records found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF9F5] border-b border-[#F0EFEA] text-[10px] font-bold text-[#7B8573] tracking-wider uppercase">
                <tr>
                  <th className="px-5 py-3">{t("adminTables.columnName")}</th>
                  <th className="px-5 py-3">{t("adminTables.columnRoleType")}</th>
                  <th className="px-5 py-3">{t("adminTables.columnStatus")}</th>
                  <th className="px-5 py-3">{t("adminTables.columnLastActivity")}</th>
                  <th className="px-5 py-3 text-right">{t("adminTables.columnActions")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EFEA]">
                {filteredRecords.map((r) => (
                  <AdminTableRow key={r.id} record={r} />
                ))}
              </tbody>
            </table>
          </div>
        )}

        <AdminTablePagination total={filteredRecords.length} />
      </div>
    </div>
  );
}
