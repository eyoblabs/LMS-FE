"use client";

import React from "react";
import { AdminPortalUser } from "@/types/admin/adminUser";
import { CheckCircle2, ShieldAlert } from "lucide-react";
import { useAuthStore } from "@/stores/authStore";
import { AdminUserAvatar } from "../../ui/AdminUserAvatar";
import { useI18n, INTL_LOCALE } from "@/i18n";

interface AdminAdminsTableRowProps {
  adminUser: AdminPortalUser;
  onManage: (adminUser: AdminPortalUser) => void;
}

export function AdminAdminsTableRow({ adminUser, onManage }: AdminAdminsTableRowProps) {
  const currentUser = useAuthStore((s) => s.user);
  const { t, language } = useI18n();
  const fullName = adminUser.name?.trim() || `${adminUser.firstName} ${adminUser.lastName}`.trim() || adminUser.email.split("@")[0];
  const initials = fullName.split(" ").filter(Boolean).map((p) => p[0]).join("").slice(0, 2).toUpperCase() || "AD";
  const joinedDate = new Date(adminUser.createdAt).toLocaleDateString(INTL_LOCALE[language], {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const isSuper = adminUser.isSuperuser;
  const isSelf = Boolean(
    currentUser &&
      (String(currentUser.id).trim() === String(adminUser.id).trim() ||
        (currentUser.email && currentUser.email.toLowerCase() === adminUser.email.toLowerCase()))
  );

  return (
    <tr className="hover:bg-[#FAF9F5] dark:hover:bg-[#1E2519] transition-colors border-b border-[#F0EFEA] dark:border-[#2A3424]">
      {/* Name & Email */}
      <td className="px-5 py-3.5">
        <div className="flex items-center gap-3">
          <AdminUserAvatar
            src={adminUser.profilePicture}
            role="admin"
            name={fullName}
            initials={initials}
            size="sm"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <p className="font-semibold text-[#1E281C] dark:text-[#ECE9DD] truncate leading-tight">
                {fullName}
              </p>
              {isSelf && (
                <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-[#D9A441]/20 text-[#8C6218] dark:text-[#F3CA7E] border border-[#D9A441]/40 shrink-0">
                  {t("adminAdmins.row.you")}
                </span>
              )}
            </div>
            <p className="text-[11px] text-[#7A8272] dark:text-[#9DA694] truncate">{adminUser.email}</p>
          </div>
        </div>
      </td>

      {/* Phone */}
      <td className="px-5 py-3.5 text-[#424A3B] dark:text-[#CAD3C0]">
        <div className="flex items-center gap-1.5">
          <span className="font-mono text-xs">{adminUser.phone || "—"}</span>
          {adminUser.isPhoneVerified && (
            <span title={t("adminAdmins.row.phoneVerified")}>
              <CheckCircle2 className="w-3.5 h-3.5 text-[#304831] dark:text-[#5F8C49] shrink-0" />
            </span>
          )}
        </div>
      </td>

      {/* Privilege Level */}
      <td className="px-5 py-3.5">
        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
          isSuper
            ? "bg-[#F3EFE6] dark:bg-[#322A1E] text-[#8C6218] dark:text-[#F3CA7E]"
            : "bg-[#EAF1E7] dark:bg-[#202E1E] text-[#2C5228] dark:text-[#A9DEA5]"
        }`}>
          <ShieldAlert className="w-3 h-3" />
          {isSuper ? t("adminAdmins.row.superAdmin") : t("adminAdmins.row.systemAdmin")}
        </span>
      </td>

      {/* Status */}
      <td className="px-5 py-3.5">
        <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
          adminUser.isActive
            ? "bg-[#E6F3E6] dark:bg-[#20391F] text-[#285E2B] dark:text-[#94E098]"
            : "bg-[#FDECEC] dark:bg-[#3D1E1E] text-[#A62828] dark:text-[#F39C9C]"
        }`}>
          {adminUser.isActive ? t("adminAdmins.row.active") : t("adminAdmins.row.suspended")}
        </span>
      </td>

      {/* Joined Date */}
      <td className="px-5 py-3.5 text-[#636C5D] dark:text-[#9DA694] whitespace-nowrap text-xs">
        {joinedDate}
      </td>

      {/* Actions */}
      <td className="px-5 py-3.5 text-right">
        <button
          type="button"
          onClick={() => onManage(adminUser)}
          className="px-3.5 py-1.5 bg-white dark:bg-[#20271B] border border-[#E0DED4] dark:border-[#35402D] rounded-lg text-xs font-semibold text-[#292907] dark:text-[#ECE9DD] hover:bg-black/5 dark:hover:bg-white/10 hover:border-[#D9A441] transition-colors cursor-pointer shadow-2xs"
        >
          {t("adminAdmins.row.manage")}
        </button>
      </td>
    </tr>
  );
}
