"use client";

import React from "react";
import { AdminStudentUser } from "@/types/admin/student";
import { CheckCircle2 } from "lucide-react";
import { AdminUserAvatar } from "../../ui/AdminUserAvatar";
import { useI18n, formatStudentDate } from "@/i18n";

interface AdminStudentTableRowProps {
  student: AdminStudentUser;
  onManage: (student: AdminStudentUser) => void;
}

export function AdminStudentTableRow({ student, onManage }: AdminStudentTableRowProps) {
  const { t, language } = useI18n();
  const fullName = student.name?.trim() || `${student.firstName} ${student.lastName}`.trim() || student.email.split("@")[0];
  const initials = fullName
    .split(" ")
    .filter(Boolean)
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase() || "ST";

  const joinedDate = formatStudentDate(student.createdAt, language, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <tr className="hover:bg-[#FAF9F5] dark:hover:bg-[#1E2519] transition-colors border-b border-[#F0EFEA] dark:border-[#2A3424]">
      {/* Name and Email */}
      <td className="px-5 py-3.5">
        <div className="flex items-center gap-3">
          <AdminUserAvatar
            src={student.profilePicture}
            role="student"
            name={fullName}
            initials={initials}
            size="sm"
          />
          <div className="min-w-0">
            <p className="font-semibold text-[#1E281C] dark:text-[#ECE9DD] truncate leading-tight">
              {fullName}
            </p>
            <p className="text-[11px] text-[#7A8272] dark:text-[#9DA694] truncate">{student.email}</p>
          </div>
        </div>
      </td>

      {/* Phone / Contact */}
      <td className="px-5 py-3.5 text-[#424A3B] dark:text-[#CAD3C0]">
        <div className="flex items-center gap-1.5">
          <span className="font-mono text-xs">{student.phone || "—"}</span>
          {student.isPhoneVerified && (
            <span title={t("adminUsers.phoneVerified")}>
              <CheckCircle2 className="w-3.5 h-3.5 text-[#304831] dark:text-[#5F8C49] shrink-0" />
            </span>
          )}
        </div>
      </td>

      {/* Status */}
      <td className="px-5 py-3.5">
        <span
          className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
            student.isActive
              ? "bg-[#E6F3E6] dark:bg-[#20391F] text-[#285E2B] dark:text-[#94E098]"
              : "bg-[#FDECEC] dark:bg-[#3D1E1E] text-[#A62828] dark:text-[#F39C9C]"
          }`}
        >
          {student.isActive ? t("adminStatus.active") : t("adminStatus.suspended")}
        </span>
      </td>

      {/* Joined Date */}
      <td className="px-5 py-3.5 text-[#636C5D] dark:text-[#9DA694] whitespace-nowrap text-xs">
        {joinedDate}
      </td>

      {/* Manage Action */}
      <td className="px-5 py-3.5 text-right">
        <button
          type="button"
          onClick={() => onManage(student)}
          className="px-3.5 py-1.5 bg-white dark:bg-[#20271B] border border-[#E0DED4] dark:border-[#35402D] rounded-lg text-xs font-semibold text-[#292907] dark:text-[#ECE9DD] hover:bg-black/5 dark:hover:bg-white/10 hover:border-[#D9A441] transition-colors cursor-pointer shadow-2xs"
        >
          {t("adminCommon.manage")}
        </button>
      </td>
    </tr>
  );
}
