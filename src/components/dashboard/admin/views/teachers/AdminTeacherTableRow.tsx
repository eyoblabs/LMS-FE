"use client";

import React, { useState } from "react";
import { AdminTeacherUser } from "@/types/admin/teacher";
import { CheckCircle2, ShieldCheck, Clock, Sparkles } from "lucide-react";
import { AdminUserAvatar } from "../../ui/AdminUserAvatar";
import { useI18n, INTL_LOCALE } from "@/i18n";

interface AdminTeacherTableRowProps {
  teacher: AdminTeacherUser;
  onManage: (teacher: AdminTeacherUser) => void;
  onApprove: (id: string, isApproved: boolean) => Promise<boolean>;
  onApproveAi: (id: string, isAiApproved: boolean) => Promise<boolean>;
}

export function AdminTeacherTableRow({ teacher, onManage, onApprove, onApproveAi }: AdminTeacherTableRowProps) {
  const [busyAi, setBusyAi] = useState(false);
  const [busyApprove, setBusyApprove] = useState(false);
  const { t, language } = useI18n();
  const fullName = teacher.name?.trim() || `${teacher.firstName} ${teacher.lastName}`.trim() || teacher.email.split("@")[0];
  const initials = fullName.split(" ").filter(Boolean).map((p) => p[0]).join("").slice(0, 2).toUpperCase() || "TR";
  const joinedDate = new Date(teacher.createdAt).toLocaleDateString(INTL_LOCALE[language], {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const subjects = teacher.subjectsTaught?.length ? teacher.subjectsTaught : [t("adminTeachers.table.generalSubject")];
  const hasAiRequest = Boolean(teacher.aiAccessRequestedAt) && !teacher.isAiApproved;

  const handleQuickAiApprove = async () => {
    setBusyAi(true);
    await onApproveAi(teacher.id, true);
    setBusyAi(false);
  };

  const handleQuickApprove = async () => {
    setBusyApprove(true);
    await onApprove(teacher.id, true);
    setBusyApprove(false);
  };

  return (
    <tr className="hover:bg-[#FAF9F5] dark:hover:bg-[#1E2519] transition-colors border-b border-[#F0EFEA] dark:border-[#2A3424]">
      <td className="px-5 py-3.5">
        <div className="flex items-center gap-3">
          <AdminUserAvatar src={teacher.profilePicture} role="teacher" name={fullName} initials={initials} size="sm" />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              {teacher.ordinationTitle && (
                <span className="text-[10px] font-bold px-1.5 py-0.2 bg-[#F1ECE0] dark:bg-[#342D21] text-[#916A19] dark:text-[#E4BA60] rounded">
                  {teacher.ordinationTitle}
                </span>
              )}
              <p className="font-semibold text-[#1E281C] dark:text-[#ECE9DD] truncate leading-tight">{fullName}</p>
            </div>
            <p className="text-[11px] text-[#7A8272] dark:text-[#9DA694] truncate">{teacher.email}</p>
          </div>
        </div>
      </td>

      <td className="px-5 py-3.5 text-[#424A3B] dark:text-[#CAD3C0]">
        <div className="flex items-center gap-1.5">
          <span className="font-mono text-xs">{teacher.phone || "—"}</span>
          {teacher.isPhoneVerified && (
            <span title={t("adminTeachers.row.phoneVerified")}>
              <CheckCircle2 className="w-3.5 h-3.5 text-[#304831] dark:text-[#5F8C49] shrink-0" />
            </span>
          )}
        </div>
      </td>

      <td className="px-5 py-3.5">
        <div className="flex flex-wrap gap-1 max-w-[180px]">
          {subjects.slice(0, 2).map((s, idx) => (
            <span key={idx} className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-[#F1EFE8] dark:bg-[#2A3424] text-[#34442E] dark:text-[#C5CCBD] truncate">
              {s}
            </span>
          ))}
          {subjects.length > 2 && (
            <span className="text-[10px] text-[#7A8272] dark:text-[#9DA694] self-center">+{subjects.length - 2}</span>
          )}
        </div>
      </td>

      <td className="px-5 py-3.5">
        <div className="flex flex-col gap-1 items-start">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${
              teacher.isApprovedTeacher
                ? "bg-[#E6F3E6] dark:bg-[#20391F] text-[#285E2B] dark:text-[#94E098]"
                : "bg-[#FEF5E7] dark:bg-[#3D321E] text-[#B87A14] dark:text-[#F3CA7E]"
            }`}>
              {teacher.isApprovedTeacher ? <ShieldCheck className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
              {teacher.isApprovedTeacher
                ? t("adminTeachers.row.approved")
                : t("adminTeachers.row.pending")}
            </span>
            {teacher.isAiApproved ? (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#F3EEDB] dark:bg-[#352C18] text-[#8F6816] dark:text-[#E7C065]" title={t("adminTeachers.row.aiSuiteActiveTitle")}>
                <Sparkles className="w-2.5 h-2.5" />
                {t("adminTeachers.row.aiSuiteActive")}
              </span>
            ) : hasAiRequest ? (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FFF4D6] dark:bg-[#423212] text-[#A9710E] dark:text-[#F6CB6C] border border-[#D9A441]/50" title={t("adminTeachers.row.aiSuiteRequestedTitle")}>
                <Sparkles className="w-2.5 h-2.5" />
                {t("adminTeachers.row.aiSuiteRequested")}
              </span>
            ) : null}
          </div>
          <span className={`inline-block px-2 py-0.2 rounded-full text-[9px] font-bold ${
            teacher.isActive ? "text-[#4B6E47] dark:text-[#A7DBA4]" : "text-[#B93838] dark:text-[#F3A0A0]"
          }`}>
            {teacher.isActive
              ? t("adminTeachers.row.active")
              : t("adminTeachers.row.suspended")}
          </span>
        </div>
      </td>

      <td className="px-5 py-3.5 text-[#636C5D] dark:text-[#9DA694] whitespace-nowrap text-xs">{joinedDate}</td>

      <td className="px-5 py-3.5 text-right">
        <div className="inline-flex items-center justify-end gap-1.5">
          {hasAiRequest && (
            <button
              type="button"
              onClick={handleQuickAiApprove}
              disabled={busyAi}
              className="px-2.5 py-1.5 bg-[#D9A441] hover:bg-[#C29033] text-[#292907] rounded-lg text-[11px] font-bold inline-flex items-center gap-1 transition-colors cursor-pointer shadow-2xs disabled:opacity-60"
              title={t("adminTeachers.row.aiApproveTitle")}
            >
              <Sparkles className="w-3 h-3" />
              {busyAi ? t("adminTeachers.row.approving") : t("adminTeachers.row.approveAiSuite")}
            </button>
          )}
          {!teacher.isApprovedTeacher && (
            <button
              type="button"
              onClick={handleQuickApprove}
              disabled={busyApprove}
              className="px-2.5 py-1.5 bg-[#30402C] hover:bg-[#3E5239] text-white rounded-lg text-[11px] font-bold inline-flex items-center gap-1 transition-colors cursor-pointer shadow-2xs disabled:opacity-60"
              title={t("adminTeachers.row.approveAccreditation")}
            >
              <ShieldCheck className="w-3 h-3" />
              {busyApprove ? t("adminTeachers.row.approving") : t("adminTeachers.row.approve")}
            </button>
          )}
          <button
            type="button"
            onClick={() => onManage(teacher)}
            className="px-3.5 py-1.5 bg-white dark:bg-[#20271B] border border-[#E0DED4] dark:border-[#35402D] rounded-lg text-xs font-semibold text-[#292907] dark:text-[#ECE9DD] hover:bg-black/5 dark:hover:bg-white/10 hover:border-[#D9A441] transition-colors cursor-pointer shadow-2xs"
          >
            {t("adminTeachers.row.manage")}
          </button>
        </div>
      </td>
    </tr>
  );
}
