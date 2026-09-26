"use client";

import React, { useState } from "react";
import { SlidersHorizontal, Plus, Download } from "lucide-react";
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

/** Tab ids stay backend enums so filtering never depends on translated text. */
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

  return (
    <div className="space-y-5 font-manrope">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold font-bricolage text-[#1E281C] capitalize">
            {title}
          </h2>
          <p className="text-xs text-[#7A8272]">{subtitle}</p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            className="px-3.5 py-2 bg-white border border-[#E0DED4] text-[#292907] rounded-xl text-xs font-semibold hover:bg-black/5 transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#7B8272]" />
            {t("adminCommon.filters")}
          </button>
          <button
            type="button"
            className="px-4 py-2 bg-[#253924] text-white rounded-xl text-xs font-semibold hover:bg-[#1B2B1B] transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <Plus className="w-4 h-4" />
            {t("adminTables.addEntity", { entity: title.replace(/s$/, "") })}
          </button>
        </div>
      </div>

      {/* Tabs and Export Action */}
      <div className="bg-white rounded-2xl border border-[#EBE8DC] shadow-xs overflow-hidden">
        <div className="p-4 border-b border-[#F0EFEA] flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 bg-[#F6F5F0] p-1 rounded-xl">
            {TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === tab
                    ? "bg-white text-[#1E281C] shadow-xs"
                    : "text-[#7A8272] hover:text-[#1E281C]"
                }`}
              >
                {t(TAB_LABEL_KEY[tab])}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="px-3 py-1.5 bg-white border border-[#E0DED4] rounded-lg text-xs font-semibold text-[#292907] hover:bg-black/5 transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#7B8272]" />
            {t("adminCommon.exportCsv")}
          </button>
        </div>

        {/* Table */}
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

        <AdminTablePagination total={filteredRecords.length} />
      </div>
    </div>
  );
}
