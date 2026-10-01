"use client";

import React from "react";
import { AdminGemgamiUser } from "@/types/admin/gemgami";
import { CheckCircle2, Shield } from "lucide-react";
import { AdminUserAvatar } from "../../ui/AdminUserAvatar";
import { useI18n, INTL_LOCALE } from "@/i18n";

interface AdminGemgamiTableRowProps {
  reviewer: AdminGemgamiUser;
  onManage: (reviewer: AdminGemgamiUser) => void;
}

export function AdminGemgamiTableRow({ reviewer, onManage }: AdminGemgamiTableRowProps) {
  const { t, language } = useI18n();
  const fullName = reviewer.name?.trim() || `${reviewer.firstName} ${reviewer.lastName}`.trim() || reviewer.email.split("@")[0];
  const initials = fullName.split(" ").filter(Boolean).map((p) => p[0]).join("").slice(0, 2).toUpperCase() || "GM";
  const joinedDate = new Date(reviewer.createdAt).toLocaleDateString(INTL_LOCALE[language], {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const specializations = reviewer.interests?.length
    ? reviewer.interests
    : [t("adminGemgami.row.defaultTrack")];

  return (
    <tr className="hover:bg-[#FAF9F5] dark:hover:bg-[#1E2519] transition-colors border-b border-[#F0EFEA] dark:border-[#2A3424]">
      {/* Name, Title & Email */}
      <td className="px-5 py-3.5">
        <div className="flex items-center gap-3">
          <AdminUserAvatar
            src={reviewer.profilePicture}
            role="gemgami"
            initials={initials}
            size="sm"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              {reviewer.ordinationTitle && (
                <span className="text-[10px] font-bold px-1.5 py-0.2 bg-[#F1ECE0] dark:bg-[#342D21] text-[#916A19] dark:text-[#E4BA60] rounded">
                  {reviewer.ordinationTitle}
                </span>
              )}
              <p className="font-semibold text-[#1E281C] dark:text-[#ECE9DD] truncate leading-tight">
                {fullName}
              </p>
            </div>
            <p className="text-[11px] text-[#7A8272] dark:text-[#9DA694] truncate">{reviewer.email}</p>
          </div>
        </div>
      </td>

      {/* Phone */}
      <td className="px-5 py-3.5 text-[#424A3B] dark:text-[#CAD3C0]">
        <div className="flex items-center gap-1.5">
          <span className="font-mono text-xs">{reviewer.phone || "—"}</span>
          {reviewer.isPhoneVerified && (
            <span title={t("adminGemgami.row.phoneVerified")}>
              <CheckCircle2 className="w-3.5 h-3.5 text-[#304831] dark:text-[#5F8C49] shrink-0" />
            </span>
          )}
        </div>
      </td>

      {/* Specialization / Committee Track */}
      <td className="px-5 py-3.5">
        <div className="flex flex-wrap gap-1 max-w-[180px]">
          {specializations.slice(0, 2).map((s, idx) => (
            <span key={idx} className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-[#F4EFE6] dark:bg-[#2F291E] text-[#6A4E23] dark:text-[#E4C896] truncate flex items-center gap-1">
              <Shield className="w-2.5 h-2.5" />
              {s}
            </span>
          ))}
        </div>
      </td>

      {/* Status */}
      <td className="px-5 py-3.5">
        <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
          reviewer.isActive
            ? "bg-[#E6F3E6] dark:bg-[#20391F] text-[#285E2B] dark:text-[#94E098]"
            : "bg-[#FDECEC] dark:bg-[#3D1E1E] text-[#A62828] dark:text-[#F39C9C]"
        }`}>
          {reviewer.isActive ? t("adminStatus.active") : t("adminStatus.suspended")}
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
          onClick={() => onManage(reviewer)}
          className="px-3.5 py-1.5 bg-white dark:bg-[#20271B] border border-[#E0DED4] dark:border-[#35402D] rounded-lg text-xs font-semibold text-[#292907] dark:text-[#ECE9DD] hover:bg-black/5 dark:hover:bg-white/10 hover:border-[#D9A441] transition-colors cursor-pointer shadow-2xs"
        >
          {t("adminGemgami.row.manage")}
        </button>
      </td>
    </tr>
  );
}
