"use client";

import React from "react";
import { PermissionDefinition, SystemRole } from "@/types/admin/permissions";
import { ROLES } from "../rbacConstants";

interface RbacRoleCardsProps {
  permissions: PermissionDefinition[];
  roleCounts: Record<SystemRole, number>;
  isLoading?: boolean;
}

export function RbacRoleCards({ permissions, roleCounts, isLoading }: RbacRoleCardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
      {ROLES.map(({ id, label, color, icon: Icon }) => {
        const count = roleCounts[id] || 0;
        const permCount = permissions.filter((p) =>
          p.roles.includes(id)
        ).length;
        return (
          <div
            key={id}
            className="p-4 rounded-2xl bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694]">
                  {label}
                </p>
                {isLoading ? (
                  <div className="space-y-1.5 mt-2">
                    <div className="w-16 h-6 rounded shimmer-medium" />
                    <div className="w-28 h-3 rounded shimmer" />
                  </div>
                ) : (
                  <>
                    <div className="text-xl font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD] mt-1">
                      {count} users
                    </div>
                    <p className="text-xs text-[#7B8573] dark:text-[#9DA694] mt-0.5">
                      {permCount} permission grants
                    </p>
                  </>
                )}
              </div>
              <div className={`p-2.5 rounded-xl ${color} shrink-0`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
