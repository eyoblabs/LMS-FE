"use client";

import React, { useEffect, useMemo, useCallback } from "react";
import { Search, Download, RefreshCw } from "lucide-react";
import { useAdminPermissionsStore } from "@/stores/admin/useAdminPermissionsStore";
import { AdminPermissionsStats } from "./AdminPermissionsStats";
import { AdminPermissionsTable } from "./AdminPermissionsTable";
import { AdminPermissionsDetailDrawer } from "./AdminPermissionsDetailDrawer";
import { PermissionModule, SystemRole } from "@/types/admin/permissions";

const MODULE_TABS: (PermissionModule | "All")[] = [
  "All",
  "Governance",
  "Curriculum",
  "Review",
  "Assessments",
  "Finance",
  "Media",
];

function rSafe(str: string) {
  return `"${str.replaceAll('"', '""')}"`;
}

export function AdminPermissionsManagementView() {
  const store = useAdminPermissionsStore();
  const fetchPermissions = useAdminPermissionsStore((s) => s.fetchPermissions);

  useEffect(() => {
    fetchPermissions();
  }, [fetchPermissions]);

  const filteredPermissions = useMemo(() => {
    return store.permissions.filter((p) => {
      const matchModule = store.moduleFilter === "All" || p.module === store.moduleFilter;
      const matchRole = store.roleFilter === "all" || p.roles.includes(store.roleFilter as SystemRole);
      const q = store.searchQuery.toLowerCase().trim();
      const matchQuery = !q || p.name.toLowerCase().includes(q) || p.code.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
      return matchModule && matchRole && matchQuery;
    });
  }, [store.permissions, store.moduleFilter, store.roleFilter, store.searchQuery]);

  const handleExportCsv = useCallback(() => {
    const headers = ["ID", "Code", "Name", "Module", "Risk", "Roles", "UserAccessCount"];
    const rows = filteredPermissions.map((p) => [rSafe(p.id), rSafe(p.code), rSafe(p.name), rSafe(p.module), rSafe(p.risk), rSafe(p.roles.join("; ")), p.userCount ?? 0]);
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([[headers.join(","), ...rows.map((r) => r.join(","))].join("\n")], { type: "text/csv;charset=utf-8;" }));
    link.setAttribute("download", `permissions_matrix_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [filteredPermissions]);

  return (
    <div className="space-y-5 font-manrope">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD]">
              Permissions & Access Matrix
            </h2>
            <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-[#E8E6DC] dark:bg-[#2A3624] text-[#292907] dark:text-[#ECE9DD]">
              {store.permissions.length} Defined Capabilities
            </span>
          </div>
          <p className="text-xs text-[#7A8272] dark:text-[#9DA694] mt-0.5">
            Role-based capability registry, privilege boundaries, and real active user grants.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => store.fetchPermissions()}
            className="p-2 bg-white dark:bg-[#1E271B] border border-[#E0DED4] dark:border-[#2D3A27] text-[#292907] dark:text-[#ECE9DD] rounded-xl text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer shadow-xs"
            title="Refresh permissions and active user counts"
          >
            <RefreshCw className={`w-4 h-4 ${store.isLoading ? "animate-spin" : ""}`} />
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            className="px-3.5 py-2 bg-white dark:bg-[#1E271B] border border-[#E0DED4] dark:border-[#2D3A27] text-[#292907] dark:text-[#ECE9DD] rounded-xl text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/5 transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <Download className="w-3.5 h-3.5 text-[#7B8272]" />
            Export Matrix
          </button>
        </div>
      </div>

      {/* KPI Stats */}
      <AdminPermissionsStats stats={store.stats} isLoading={store.isLoading} />

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-2xl bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#7A8272]" />
          <input
            type="text"
            value={store.searchQuery}
            onChange={(e) => store.setSearchQuery(e.target.value)}
            placeholder="Search permissions by name, code, or description..."
            className="w-full pl-9 pr-4 py-2 bg-[#F6F5F0] dark:bg-[#20291D] border border-[#EBE8DC] dark:border-[#2C3826] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] placeholder:text-[#8D9684] focus:outline-none focus:ring-1 focus:ring-[#283C25]"
          />
        </div>

        {/* Module Filter Tabs */}
        <div className="flex items-center gap-1 bg-[#F6F5F0] dark:bg-[#20291D] p-1 rounded-xl overflow-x-auto">
          {MODULE_TABS.map((mod) => (
            <button
              key={mod}
              type="button"
              onClick={() => store.setModuleFilter(mod)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                store.moduleFilter === mod
                  ? "bg-white dark:bg-[#293B26] text-[#1E281C] dark:text-[#ECE9DD] shadow-xs"
                  : "text-[#7A8272] dark:text-[#9DA694] hover:text-[#1E281C] dark:hover:text-[#ECE9DD]"
              }`}
            >
              {mod}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <AdminPermissionsTable
        permissions={filteredPermissions}
        isLoading={store.isLoading}
        onInspect={store.openDrawer}
      />

      {/* Drawer */}
      <AdminPermissionsDetailDrawer
        permission={store.selectedPermission}
        isOpen={store.isDrawerOpen}
        onClose={store.closeDrawer}
      />
    </div>
  );
}
