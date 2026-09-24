"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { useAdminPermissionsStore } from "@/stores/admin/useAdminPermissionsStore";
import { PermissionModule } from "@/types/admin/permissions";
import { Download, RefreshCw, Info } from "lucide-react";
import { ROLES } from "../rbacConstants";
import { RbacSkeleton } from "./RbacSkeleton";
import { RbacRoleCards } from "./RbacRoleCards";
import { RbacMatrixTable } from "./RbacMatrixTable";
import { RbacToolbar } from "./RbacToolbar";
import { RbacPagination } from "./RbacPagination";

export function AdminRbacView() {
  const { permissions, roleCounts, isLoading, fetchPermissions } =
    useAdminPermissionsStore();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedModule, setSelectedModule] = useState<PermissionModule | "All">("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  useEffect(() => {
    if (permissions.length === 0) fetchPermissions();
  }, [permissions.length, fetchPermissions]);

  const filteredPermissions = useMemo(() => {
    return permissions.filter((p) => {
      const matchModule = selectedModule === "All" || p.module === selectedModule;
      const q = searchQuery.toLowerCase().trim();
      const matchQuery = !q || p.name.toLowerCase().includes(q) || p.code.toLowerCase().includes(q);
      return matchModule && matchQuery;
    });
  }, [permissions, selectedModule, searchQuery]);

  const totalPages = Math.ceil(filteredPermissions.length / pageSize) || 1;

  const paginatedPermissions = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredPermissions.slice(start, start + pageSize);
  }, [filteredPermissions, currentPage, pageSize]);

  const handleSearchChange = (q: string) => {
    setSearchQuery(q);
    setCurrentPage(1);
  };

  const handleModuleChange = (mod: PermissionModule | "All") => {
    setSelectedModule(mod);
    setCurrentPage(1);
  };

  const handlePageSizeChange = (size: number) => {
    setPageSize(size);
    setCurrentPage(1);
  };

  const handleExportMatrix = useCallback(() => {
    const headers = ["Module", "Permission", "Code", ...ROLES.map((r) => r.label)];
    const rows = filteredPermissions.map((p) => [
      p.module,
      `"${p.name.replaceAll('"', '""')}"`,
      p.code,
      ...ROLES.map((r) => (p.roles.includes(r.id) ? "✓" : "—")),
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    link.setAttribute("download", `rbac_matrix_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [filteredPermissions]);

  if (isLoading && permissions.length === 0) return <RbacSkeleton />;

  return (
    <div className="space-y-5 font-manrope">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD]">
              Role-Based Access Control
            </h2>
            <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-[#E8E6DC] dark:bg-[#2A3624] text-[#292907] dark:text-[#ECE9DD]">
              {ROLES.length} System Roles
            </span>
          </div>
          <p className="text-xs text-[#7A8272] dark:text-[#9DA694] mt-0.5">
            Visual capability matrix showing which permissions are granted to each platform role.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => fetchPermissions()}
            className="p-2 bg-white dark:bg-[#1E271B] border border-[#E0DED4] dark:border-[#2D3A27] text-[#292907] dark:text-[#ECE9DD] rounded-xl text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer shadow-xs"
            title="Refresh"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
          </button>
          <button
            type="button"
            onClick={handleExportMatrix}
            className="px-3.5 py-2 bg-white dark:bg-[#1E271B] border border-[#E0DED4] dark:border-[#2D3A27] text-[#292907] dark:text-[#ECE9DD] rounded-xl text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/5 transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <Download className="w-3.5 h-3.5 text-[#7B8272]" />
            Export Matrix
          </button>
        </div>
      </div>

      <RbacRoleCards permissions={permissions} roleCounts={roleCounts} isLoading={isLoading} />

      <RbacToolbar
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        selectedModule={selectedModule}
        onModuleChange={handleModuleChange}
        totalFiltered={filteredPermissions.length}
      />

      <RbacMatrixTable
        permissions={paginatedPermissions}
        roleCounts={roleCounts}
        isLoading={isLoading}
      />

      <RbacPagination
        currentPage={currentPage}
        totalPages={totalPages}
        pageSize={pageSize}
        totalItems={filteredPermissions.length}
        onPageChange={setCurrentPage}
        onPageSizeChange={handlePageSizeChange}
      />

      <div className="p-4 rounded-2xl bg-[#F8F7F0] dark:bg-[#1E2519] border border-[#EBE8DC] dark:border-[#2C3826] flex items-start gap-3">
        <Info className="w-4 h-4 text-[#D9A441] shrink-0 mt-0.5" />
        <div className="text-xs text-[#626A59] dark:text-[#A7B09F] space-y-1">
          <p className="font-semibold text-[#1E281C] dark:text-[#ECE9DD]">Strict RBAC Enforcement</p>
          <p>
            Permissions are enforced at the API gateway level via JWT role claims and validated on every
            request through DRF permission classes. Role assignments are immutable at runtime —
            changes require administrator clearance and are recorded in the security audit log.
          </p>
        </div>
      </div>
    </div>
  );
}
