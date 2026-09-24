"use client";

import React from "react";
import { PermissionDefinition } from "@/types/admin/permissions";
import { AdminPermissionsTableRow } from "./AdminPermissionsTableRow";
import { AdminPermissionsTableSkeleton } from "./AdminPermissionsTableSkeleton";
import { KeyRound } from "lucide-react";

interface AdminPermissionsTableProps {
  permissions: PermissionDefinition[];
  isLoading: boolean;
  onInspect: (perm: PermissionDefinition) => void;
}

export function AdminPermissionsTable({
  permissions,
  isLoading,
  onInspect,
}: AdminPermissionsTableProps) {
  return (
    <div className="bg-white dark:bg-[#1A2217] rounded-2xl border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs overflow-hidden font-manrope">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#FAF9F5] dark:bg-[#1E271B] border-b border-[#F0EFEA] dark:border-[#2A3424] text-[10px] font-bold text-[#7B8573] dark:text-[#9DA694] tracking-wider uppercase">
            <tr>
              <th className="px-5 py-3">PERMISSION & CAPABILITY</th>
              <th className="px-5 py-3">DOMAIN</th>
              <th className="px-5 py-3">ROLE GRANTS</th>
              <th className="px-5 py-3">RISK PROFILE</th>
              <th className="px-5 py-3">REAL ACCESS COUNT</th>
              <th className="px-5 py-3 text-right">ACTIONS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0EFEA] dark:divide-[#2A3424]">
            {isLoading ? (
              <AdminPermissionsTableSkeleton rows={7} />
            ) : permissions.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-5 py-12 text-center text-[#7A8272] dark:text-[#9DA694]">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <KeyRound className="w-8 h-8 text-gray-400" />
                    <p className="font-semibold text-sm text-[#292907] dark:text-[#ECE9DD]">
                      No permissions match your filter criteria
                    </p>
                    <p className="text-xs">Try adjusting your search terms or role filters.</p>
                  </div>
                </td>
              </tr>
            ) : (
              permissions.map((perm) => (
                <AdminPermissionsTableRow
                  key={perm.id}
                  permission={perm}
                  onInspect={onInspect}
                />
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
