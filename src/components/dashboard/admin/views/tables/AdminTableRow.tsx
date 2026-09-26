"use client";

import React from "react";
import { AdminTableRecord } from "@/types/admin";
import { useI18n, ADMIN_RECORD_STATUS_KEY } from "@/i18n";
import { AdminUserAvatar, AdminRoleType } from "../../ui/AdminUserAvatar";

interface AdminTableRowProps {
  record: AdminTableRecord;
}

export function AdminTableRow({ record: r }: AdminTableRowProps) {
  const { t } = useI18n();

  const getStatusBadge = () => {
    switch (r.status) {
      case "Active":
        return "bg-[#E6F3E6] text-[#285E2B]";
      case "Pending":
        return "bg-[#FEF5E7] text-[#9E6E16]";
      default:
        return "bg-[#FDECEC] text-[#A62828]";
    }
  };

  const roleLower = r.role.toLowerCase();
  const roleType: AdminRoleType = roleLower.includes("student")
    ? "student"
    : roleLower.includes("teacher") || roleLower.includes("instructor")
    ? "teacher"
    : roleLower.includes("gemgami")
    ? "gemgami"
    : "admin";

  const initials = r.name.slice(0, 2).toUpperCase();

  return (
    <tr className="hover:bg-[#FAF9F5] transition-colors">
      <td className="px-5 py-3.5">
        <div className="flex items-center gap-3">
          <AdminUserAvatar
            src={r.profilePicture}
            role={roleType}
            name={r.nameAmharic || r.name}
            initials={initials}
            size="sm"
          />
          <div className="min-w-0">
            <p className="font-semibold text-[#1E281C] truncate leading-tight">
              {r.nameAmharic || r.name}
            </p>
            <p className="text-[11px] text-[#7A8272] truncate">{r.email}</p>
          </div>
        </div>
      </td>
      <td className="px-5 py-3.5 font-medium text-[#292907]">{r.role}</td>
      <td className="px-5 py-3.5">
        <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${getStatusBadge()}`}>
          {t(ADMIN_RECORD_STATUS_KEY[r.status])}
        </span>
      </td>
      <td className="px-5 py-3.5 text-[#636C5D]">{r.lastActivity}</td>
      <td className="px-5 py-3.5 text-right">
        <button
          type="button"
          className="px-3 py-1 bg-white border border-[#E0DED4] rounded-lg text-xs font-semibold text-[#292907] hover:bg-black/5 transition-colors cursor-pointer"
        >
          {t("adminCommon.manage")}
        </button>
      </td>
    </tr>
  );
}
