"use client";

import React from "react";
import { PermissionDefinition, SystemRole } from "@/types/admin/permissions";
import { ShieldAlert, KeyRound } from "lucide-react";

interface AdminPermissionsTableRowProps {
  permission: PermissionDefinition;
  onInspect: (perm: PermissionDefinition) => void;
}

const ROLE_BADGES: Record<SystemRole, { label: string; cls: string }> = {
  admin: { label: "Admin", cls: "bg-[#F3EFE6] text-[#8C6218] dark:bg-[#322A1E] dark:text-[#F3CA7E]" },
  committee: { label: "Committee", cls: "bg-[#EAF1E7] text-[#2C5228] dark:bg-[#1E2C1C] dark:text-[#A9DEA5]" },
  teacher: { label: "Teacher", cls: "bg-[#EAECE3] text-[#34482E] dark:bg-[#20291D] dark:text-[#A8BA9F]" },
  student: { label: "Student", cls: "bg-[#F0EFEA] text-[#555C4D] dark:bg-[#282E24] dark:text-[#C5CCBE]" },
};

const RISK_BADGES: Record<string, string> = {
  Critical: "bg-[#FDECEC] text-[#A62828] dark:bg-[#3D1E1E] dark:text-[#F39C9C] border border-[#F4B4B4] dark:border-[#5C2A2A]",
  High: "bg-[#FFF4E5] text-[#9A5B0B] dark:bg-[#352516] dark:text-[#E8AD63] border border-[#FAD6A5] dark:border-[#4E3922]",
  Medium: "bg-[#EDF5FD] text-[#1E568A] dark:bg-[#1A2634] dark:text-[#88BBE6] border border-[#BDDAF8] dark:border-[#2C4158]",
  Standard: "bg-[#E6F3E6] text-[#285E2B] dark:bg-[#20391F] dark:text-[#94E098] border border-[#BCE1BC] dark:border-[#2E522C]",
};

export function AdminPermissionsTableRow({ permission, onInspect }: AdminPermissionsTableRowProps) {
  return (
    <tr className="hover:bg-[#FAF9F5] dark:hover:bg-[#1E2519] transition-colors border-b border-[#F0EFEA] dark:border-[#2A3424]">
      {/* Permission & Code */}
      <td className="px-5 py-3.5">
        <div className="flex items-start gap-2.5">
          <div className="mt-0.5 p-1.5 rounded-lg bg-[#F2F0E6] dark:bg-[#222B1E] text-[#414E3A] dark:text-[#C9CCBB] shrink-0">
            <KeyRound className="w-3.5 h-3.5" />
          </div>
          <div className="min-w-0">
            <p className="font-bold text-[#1E281C] dark:text-[#ECE9DD] leading-tight truncate">
              {permission.name}
            </p>
            <p className="font-mono text-[10px] text-[#7A8272] dark:text-[#9DA694] truncate">
              {permission.code}
            </p>
          </div>
        </div>
      </td>

      {/* Module */}
      <td className="px-5 py-3.5">
        <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#E8E6DC] dark:bg-[#2A3624] text-[#292907] dark:text-[#ECE9DD]">
          {permission.module}
        </span>
      </td>

      {/* Role Grants */}
      <td className="px-5 py-3.5">
        <div className="flex flex-wrap items-center gap-1">
          {permission.roles.map((r) => {
            const badge = ROLE_BADGES[r];
            return (
              <span key={r} className={`px-2 py-0.5 rounded text-[10px] font-bold ${badge.cls}`}>
                {badge.label}
              </span>
            );
          })}
        </div>
      </td>

      {/* Risk Level */}
      <td className="px-5 py-3.5">
        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${RISK_BADGES[permission.risk] || RISK_BADGES.Standard}`}>
          {permission.risk === "Critical" && <ShieldAlert className="w-3 h-3" />}
          {permission.risk}
        </span>
      </td>

      {/* Users with Access */}
      <td className="px-5 py-3.5 text-[#30402C] dark:text-[#CAD3C0] font-semibold text-xs whitespace-nowrap">
        {permission.userCount ?? 0} active users
      </td>

      {/* Actions */}
      <td className="px-5 py-3.5 text-right">
        <button
          type="button"
          onClick={() => onInspect(permission)}
          className="px-3 py-1.5 bg-white dark:bg-[#20271B] border border-[#E0DED4] dark:border-[#35402D] rounded-lg text-xs font-semibold text-[#292907] dark:text-[#ECE9DD] hover:bg-black/5 dark:hover:bg-white/10 hover:border-[#D9A441] transition-colors cursor-pointer shadow-2xs"
        >
          Inspect
        </button>
      </td>
    </tr>
  );
}
