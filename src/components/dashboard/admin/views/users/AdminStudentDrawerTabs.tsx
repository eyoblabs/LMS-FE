"use client";

import React from "react";
import { Mail, Phone, Calendar } from "lucide-react";
import { AdminStudentUser } from "@/types/admin/student";
import { useI18n, formatStudentDate, formatNumber, type TranslationKey } from "@/i18n";

export type DrawerTab = "Progress" | "Details" | "Account";

interface AdminStudentDrawerTabsProps {
  activeTab: DrawerTab;
  student: AdminStudentUser;
}

const ACTIVE_LABEL_KEY: Record<string, TranslationKey> = {
  student: "adminUsers.studentIsActive",
  teacher: "adminUsers.teacherIsActive",
  admin: "adminUsers.adminIsActive",
  member: "adminUsers.memberIsActive",
};

const SUSPENDED_LABEL_KEY: Record<string, TranslationKey> = {
  student: "adminUsers.studentIsSuspended",
  teacher: "adminUsers.teacherIsSuspended",
  admin: "adminUsers.adminIsSuspended",
  member: "adminUsers.memberIsSuspended",
};

export function AdminStudentDrawerTabs({ activeTab, student }: AdminStudentDrawerTabsProps) {
  const { t, language } = useI18n();

  if (activeTab === "Progress") {
    return (
      <div className="space-y-4">
        <div className="bg-[#FAFBF5] dark:bg-[#20291D] border border-[#E8E6DC] dark:border-[#2D3A27] rounded-xl p-4 space-y-1">
          <span className="text-[10px] font-bold text-[#7A8272] uppercase tracking-wider block">
            {t("adminUsers.overallProgress")}
          </span>
          <b className="text-2xl font-bold font-bricolage text-[#20291C] dark:text-[#ECE9DD]">
            {student.isOnboardingComplete ? "100%" : "0%"}
          </b>
        </div>
        <div className="space-y-2">
          <h5 className="text-xs font-bold text-[#292907] dark:text-[#ECE9DD]">
            {t("adminUsers.learningTarget")}
          </h5>
          <p className="text-xs text-[#7A8272] dark:text-[#9DA694]">
            {t("adminUsers.dailyTarget", { n: formatNumber(student.dailyTarget || 30, language) })}
          </p>
        </div>
      </div>
    );
  }

  if (activeTab === "Details") {
    return (
      <div className="space-y-2.5 text-xs">
        <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#FAFBF5] dark:bg-[#20291D] border border-[#E8E6DC] dark:border-[#2D3A27]">
          <Mail className="w-4 h-4 text-[#7A8272]" />
          <span className="text-[#7A8272]">{t("adminUsers.labelEmail")}</span>
          <span className="font-semibold ml-auto truncate">{student.email}</span>
        </div>
        <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#FAFBF5] dark:bg-[#20291D] border border-[#E8E6DC] dark:border-[#2D3A27]">
          <Phone className="w-4 h-4 text-[#7A8272]" />
          <span className="text-[#7A8272]">{t("adminUsers.labelPhone")}</span>
          <span className="font-semibold ml-auto">
            {student.phone || t("adminCommon.notProvided")}
          </span>
        </div>
        <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#FAFBF5] dark:bg-[#20291D] border border-[#E8E6DC] dark:border-[#2D3A27]">
          <Calendar className="w-4 h-4 text-[#7A8272]" />
          <span className="text-[#7A8272]">{t("adminUsers.labelJoined")}</span>
          <span className="font-semibold ml-auto">
            {formatStudentDate(student.createdAt, language, {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3 text-xs">
      <div className="p-3.5 rounded-xl bg-[#FAFBF5] dark:bg-[#20291D] border border-[#E8E6DC] dark:border-[#2D3A27] flex items-center justify-between">
        <div>
          <b className="block text-[#1E281C] dark:text-[#ECE9DD]">{t("adminUsers.accountStatus")}</b>
          <span className="text-[11px] text-[#7A8272] dark:text-[#9DA694]">
            {t(student.isActive ? ACTIVE_LABEL_KEY.student : SUSPENDED_LABEL_KEY.student)}
          </span>
        </div>
        <span
          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
            student.isActive
              ? "bg-[#E6F3E6] text-[#285E2B]"
              : "bg-[#FDECEC] text-[#A62828]"
          }`}
        >
          {student.isActive ? t("adminStatus.active") : t("adminStatus.suspended")}
        </span>
      </div>
    </div>
  );
}
