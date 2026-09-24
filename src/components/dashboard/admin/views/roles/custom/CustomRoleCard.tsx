"use client";

import React from "react";
import { Shield, ShieldCheck, Users, Edit3, Trash2, Copy } from "lucide-react";
import { PermissionDefinition } from "@/types/admin/permissions";
import { CustomRole } from "./customRolesTypes";
import { cn } from "@/lib/utils";

interface CustomRoleCardProps {
  role: CustomRole;
  permissions: PermissionDefinition[];
  onEdit: (role: CustomRole) => void;
  onDelete: (id: string) => void;
  onDuplicate: (role: CustomRole) => void;
}

export function CustomRoleCard({ role, permissions, onEdit, onDelete, onDuplicate }: CustomRoleCardProps) {
  const permNames = role.permissionIds
    .map((pid) => permissions.find((p) => p.id === pid)?.name)
    .filter(Boolean);
  const displayedPerms = permNames.slice(0, 4);
  const extraCount = permNames.length - displayedPerms.length;

  return (
    <div
      className={cn(
        "p-5 rounded-2xl bg-white dark:bg-[#1A2217] border shadow-xs transition-all hover:shadow-md",
        role.isSystem ? "border-[#EBE8DC] dark:border-[#2C3826]" : "border-[#D9A441]/40 dark:border-[#D9A441]/20"
      )}
    >
      {/* Top */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className={cn("p-2 rounded-xl shrink-0", role.isSystem ? "bg-[#EAF1E7] text-[#2C5228] dark:bg-[#1E2C1C] dark:text-[#A9DEA5]" : "bg-[#FFF8EB] text-[#D9A441] dark:bg-[#2C2417] dark:text-[#EFC784]")}>
            {role.isSystem ? <ShieldCheck className="w-4 h-4" /> : <Shield className="w-4 h-4" />}
          </div>
          <div>
            <h3 className="font-bold text-sm text-[#1E281C] dark:text-[#ECE9DD] leading-tight">{role.name}</h3>
            <p className="text-[10px] text-[#7B8573] dark:text-[#9DA694] mt-0.5">{role.description}</p>
          </div>
        </div>
        <span className={cn("px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0", role.isSystem ? "bg-[#EAECE3] text-[#414E3A] dark:bg-[#20291D] dark:text-[#C5CCBE]" : "bg-[#FFF8EB] text-[#9A6214] dark:bg-[#2C2417] dark:text-[#EFC784]")}>
          {role.isSystem ? "System" : "Custom"}
        </span>
      </div>

      {/* Permissions Preview */}
      <div className="mt-3 flex flex-wrap gap-1">
        {displayedPerms.map((name) => (
          <span key={name} className="px-2 py-0.5 rounded text-[9px] font-semibold bg-[#F2F0E6] dark:bg-[#222B1E] text-[#555C4D] dark:text-[#C5CCBE] truncate max-w-[140px]">
            {name}
          </span>
        ))}
        {extraCount > 0 && (
          <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-[#E8E6DC] dark:bg-[#2A3424] text-[#7B8573]">
            +{extraCount} more
          </span>
        )}
      </div>

      {/* Footer */}
      <div className="mt-3 pt-3 border-t border-[#F0EFEA] dark:border-[#2A3424] flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs text-[#7B8573] dark:text-[#9DA694]">
          <Users className="w-3.5 h-3.5" />
          <span className="font-semibold">{role.userCount} users</span>
          <span className="mx-1">·</span>
          <span>{role.permissionIds.length} permissions</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button type="button" onClick={() => onDuplicate(role)} className="p-1.5 rounded-lg text-[#7B8573] hover:text-[#292907] dark:hover:text-[#ECE9DD] hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer" title="Duplicate">
            <Copy className="w-3.5 h-3.5" />
          </button>
          {!role.isSystem && (
            <>
              <button type="button" onClick={() => onEdit(role)} className="p-1.5 rounded-lg text-[#7B8573] hover:text-[#292907] dark:hover:text-[#ECE9DD] hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer" title="Edit">
                <Edit3 className="w-3.5 h-3.5" />
              </button>
              <button type="button" onClick={() => onDelete(role.id)} className="p-1.5 rounded-lg text-[#7B8573] hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors cursor-pointer" title="Delete">
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
