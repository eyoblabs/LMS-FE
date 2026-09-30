"use client";

import React from "react";
import { Check, Minus, ShieldAlert } from "lucide-react";
import { PermissionDefinition, SystemRole } from "@/types/admin/permissions";
import { ROLES, MODULE_COLORS } from "../rbacConstants";
import { cn } from "@/lib/utils";

interface RbacMatrixTableProps {
  permissions: PermissionDefinition[];
  roleCounts: Record<SystemRole, number>;
  isLoading?: boolean;
  onToggleRole?: (permissionId: string, role: SystemRole) => void;
}

export function RbacMatrixTable({ permissions, roleCounts, isLoading, onToggleRole }: RbacMatrixTableProps) {
  return (
    <div className="bg-white dark:bg-[#1A2217] rounded-2xl border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs font-manrope">
          <thead className="bg-[#FAF9F5] dark:bg-[#1E271B] border-b border-[#F0EFEA] dark:border-[#2A3424]">
            <tr>
              <th className="px-5 py-3 text-[10px] font-bold text-[#7B8573] dark:text-[#9DA694] tracking-wider uppercase min-w-[280px]">
                CAPABILITY
              </th>
              {ROLES.map((role) => (
                <th key={role.id} className="px-4 py-3 text-center min-w-[110px]">
                  <div className="flex flex-col items-center gap-0.5">
                    <span className={cn("px-2 py-0.5 rounded-md text-[10px] font-bold", role.color)}>
                      {role.label}
                    </span>
                    <span className="text-[9px] text-[#9DA694]">
                      {roleCounts[role.id] || 0} users
                    </span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0EFEA] dark:divide-[#2A3424]">
            {isLoading ? (
              Array.from({ length: 8 }).map((_, i) => (
                <tr key={i} className="border-b border-[#F0EFEA] dark:border-[#2A3424]">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="w-16 h-4 rounded shimmer" />
                      <div className={`h-4 rounded shimmer-medium ${i % 2 === 0 ? "w-44" : "w-36"}`} />
                    </div>
                    <div className={`h-2.5 rounded shimmer ${i % 3 === 0 ? "w-28" : "w-20"}`} />
                  </td>
                  {ROLES.map((r) => (
                    <td key={r.id} className="px-4 py-3.5 text-center">
                      <div className="inline-flex items-center justify-center w-7 h-7 rounded-lg shimmer mx-auto" />
                    </td>
                  ))}
                </tr>
              ))
            ) : permissions.length === 0 ? (
              <tr>
                <td colSpan={1 + ROLES.length} className="px-5 py-12 text-center text-[#7B8573] dark:text-[#9DA694]">
                  <ShieldAlert className="w-8 h-8 mx-auto mb-2 opacity-40" />
                  <p className="font-semibold text-sm text-[#1E281C] dark:text-[#ECE9DD]">
                    No capabilities found
                  </p>
                  <p className="text-xs mt-1">Try adjusting your search query or module filter.</p>
                </td>
              </tr>
            ) : (
              permissions.map((perm) => (
                <tr
                  key={perm.id}
                  className="border-b border-[#F0EFEA] dark:border-[#2A3424] hover:bg-[#FAF9F5] dark:hover:bg-[#1E2519] transition-colors"
                >
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span
                        className={cn(
                          "px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider shrink-0",
                          MODULE_COLORS[perm.module]
                        )}
                      >
                        {perm.module}
                      </span>
                      <p className="font-semibold text-[#1E281C] dark:text-[#ECE9DD] leading-tight truncate">
                        {perm.name}
                      </p>
                    </div>
                    <p className="text-[10px] text-[#7A8272] dark:text-[#9DA694] font-mono">
                      {perm.code}
                    </p>
                  </td>
                  {ROLES.map((role) => {
                    const hasAccess = perm.roles.includes(role.id);
                    const isAdmin = role.id === "admin";
                    return (
                      <td key={role.id} className="px-4 py-3 text-center">
                        <button
                          type="button"
                          disabled={isAdmin}
                          onClick={() => onToggleRole?.(perm.id, role.id)}
                          className={cn(
                            "inline-flex items-center justify-center w-7 h-7 rounded-lg transition-all",
                            isAdmin ? "cursor-default opacity-85" : "cursor-pointer hover:scale-110",
                            hasAccess
                              ? "bg-[#283C25]/10 dark:bg-[#3A5234]/30 text-[#2C5228] dark:text-[#A9DEA5]"
                              : "bg-[#E8E6DC]/50 dark:bg-[#2A3424]/30 text-[#C5C3B5] dark:text-[#555C4D] hover:bg-[#D9A441]/20 hover:text-[#D9A441]"
                          )}
                          title={isAdmin ? "Administrator always holds this permission" : `Click to ${hasAccess ? "revoke" : "grant"} for ${role.label}`}
                        >
                          {hasAccess ? <Check className="w-4 h-4" strokeWidth={3} /> : <Minus className="w-3.5 h-3.5" />}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
