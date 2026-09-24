"use client";

import React from "react";
import { ShieldCheck, KeyRound, Users, ShieldAlert } from "lucide-react";
import { PermissionStats } from "@/types/admin/permissions";

interface AdminPermissionsStatsProps {
  stats: PermissionStats | null;
  isLoading: boolean;
}

export function AdminPermissionsStats({ stats, isLoading }: AdminPermissionsStatsProps) {
  const cards = [
    {
      title: "System Permissions",
      value: stats?.totalPermissions ?? 22,
      sub: `${stats?.criticalPermissionsCount ?? 4} Critical clearance keys`,
      icon: KeyRound,
      color: "bg-[#EAF1E7] text-[#2C5228] dark:bg-[#1E2C1C] dark:text-[#A9DEA5]",
    },
    {
      title: "Governed Roles",
      value: stats?.totalRoles ?? 4,
      sub: "Admin, Committee, Teacher, Student",
      icon: ShieldCheck,
      color: "bg-[#F3EFE6] text-[#8C6218] dark:bg-[#322A1E] dark:text-[#F3CA7E]",
    },
    {
      title: "Users With Access",
      value: stats?.totalUsersWithAccess ?? 0,
      sub: `Live platform identities enrolled`,
      icon: Users,
      color: "bg-[#EAECE3] text-[#283C25] dark:bg-[#20291D] dark:text-[#96A886]",
    },
    {
      title: "Enforcement Level",
      value: "Strict RBAC",
      sub: "API gateway + token claim checks",
      icon: ShieldAlert,
      color: "bg-[#F5F2EB] text-[#414E3A] dark:bg-[#262C22] dark:text-[#C5CCBE]",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 font-manrope">
      {cards.map((c, i) => {
        const Icon = c.icon;
        return (
          <div
            key={i}
            className="p-4 rounded-2xl bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs flex items-start justify-between"
          >
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694]">
                {c.title}
              </p>
              <div className="text-xl font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD] mt-1">
                {isLoading ? (
                  <span className="inline-block w-16 h-5 rounded shimmer align-middle" />
                ) : (
                  c.value
                )}
              </div>
              <p className="text-xs text-[#7B8573] dark:text-[#9DA694] mt-0.5 truncate">
                {isLoading ? <span className="inline-block w-24 h-3 rounded shimmer" /> : c.sub}
              </p>
            </div>
            <div className={`p-2.5 rounded-xl ${c.color} shrink-0`}>
              <Icon className="w-5 h-5" />
            </div>
          </div>
        );
      })}
    </div>
  );
}
